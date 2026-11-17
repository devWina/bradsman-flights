# Bradsman Flights — Technical Design Document (Frontend: UI & Routes)

| | |
|---|---|
| **Status** | Draft |
| **Scope** | UI, routing, client state, mock data |
| **Out of scope** | Backend, real flight APIs, auth, payments |
| **Last updated** | 2026-11-05 |

---

## 1. Overview

Bradsman Flights is a flight-search web app modelled on the Google Flights *experience*: search for a trip, compare results, look at one itinerary, and keep a list of tracked flights. It uses its own name, logo and colours.

This phase builds the **whole frontend against mock data**. Every screen and route should work end to end so the backend can be added later by swapping one data module (see §7).

### Goals
- Every route in §3 renders and links to the others.
- Search state lives in the URL, so results pages can be shared, bookmarked and refreshed.
- Layout works from 360px phones up to wide desktops.
- Keyboard and screen-reader friendly.

### Non-goals (this phase)
- Real prices or availability, a server, accounts, checkout/payment, i18n, currency conversion.

---

## 2. Tech stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | React 19 (Create React App, `react-scripts` 5) | Already set up |
| Routing | `react-router` v7 (data/declarative mode via `createBrowserRouter`) | **To install** |
| Styling | Tailwind CSS 3 + CSS variables in `index.css` | Tailwind is installed; `@tailwind` directives currently sit in `App.css`. Move them to `index.css` and keep `App.css` for anything Tailwind can't do |
| Icons | `react-icons` (Material set) | Replace the `icons` package in `package.json`, which isn't a React icon library |
| Dates | `date-fns` | Formatting, date maths for the calendar |
| Tests | Jest + React Testing Library (ships with CRA) | Add `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` |

**Housekeeping before starting:** `public/index.html` still links `logo192.png` (deleted), and `manifest.json` likely references the deleted logos too. Update or remove those references.

---

## 3. Routes

| Path | Page | Purpose |
|---|---|---|
| `/` | `HomePage` | Hero + search form, popular destinations |
| `/search` | `SearchResultsPage` | Results list, filters, sorting |
| `/flights/:flightId` | `FlightDetailsPage` | One itinerary: legs, layovers, fare options |
| `/booking/:flightId` | `BookingPage` | Passenger form + summary (UI only, no payment) |
| `/explore` | `ExplorePage` | Browse destinations from an origin (cards; map later) |
| `/tracked` | `TrackedFlightsPage` | Flights the user starred (stored in `localStorage`) |
| `*` | `NotFoundPage` | 404 |

All pages render inside a shared `RootLayout` (Navbar, `<Outlet />`, Footer). An `errorElement` on the root route catches crashes and shows a friendly error page.

### 3.1 Router definition

```jsx
// src/router.jsx
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchResultsPage /> },
      { path: 'flights/:flightId', element: <FlightDetailsPage /> },
      { path: 'booking/:flightId', element: <BookingPage /> },
      { path: 'explore', element: <ExplorePage /> },
      { path: 'tracked', element: <TrackedFlightsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
```

```jsx
// src/index.js
root.render(
  <React.StrictMode>
    <TrackedFlightsProvider>
      <RouterProvider router={router} />
    </TrackedFlightsProvider>
  </React.StrictMode>,
);
```

Pages are loaded with `React.lazy` + `<Suspense>` so each route is its own bundle chunk.

### 3.2 Search URL contract

The search form never holds the "source of truth" for a search: it builds a URL, and the results page reads it with `useSearchParams`.

```
/search?from=LOS&to=LHR&depart=2026-12-10&return=2026-12-20&trip=round&adults=1&children=0&infants=0&cabin=economy
```

| Param | Values | Default | Required |
|---|---|---|---|
| `from`, `to` | IATA code (3 letters) | — | yes |
| `depart` | `YYYY-MM-DD` | — | yes |
| `return` | `YYYY-MM-DD` | — | only if `trip=round` |
| `trip` | `round` \| `oneway` | `round` | no |
| `adults` | 1–9 | 1 | no |
| `children`, `infants` | 0–9 | 0 | no |
| `cabin` | `economy` \| `premium` \| `business` \| `first` | `economy` | no |
| `stops` | `any` \| `0` \| `1` \| `2` | `any` | no (filter) |
| `airlines` | comma list of airline codes | all | no (filter) |
| `maxPrice` | number | none | no (filter) |
| `sort` | `best` \| `price` \| `duration` \| `departure` | `best` | no |

Rules:
- `parseSearchParams()` and `buildSearchParams()` in `src/lib/searchParams.js` are the only code that reads or writes these. They validate and fill defaults.
- If required params are missing or invalid, `/search` shows the search form with an error message instead of results.
- Filter and sort changes use `setSearchParams(..., { replace: true })` so they don't flood browser history. A new search pushes a new history entry.

### 3.3 Navigation flow

```
/  ──search──▶ /search?... ──select──▶ /flights/:id ──book──▶ /booking/:id
│                 ▲  │                       │
│                 └──┴── back keeps filters ─┘
├──▶ /explore ──pick destination──▶ /search?...
└──▶ /tracked ──open──▶ /flights/:id
```

---

## 4. Folder structure

```
src/
  index.js
  index.css              # Tailwind directives + CSS variables (theme)
  router.jsx
  layouts/
    RootLayout.jsx
  pages/
    HomePage.jsx
    SearchResultsPage.jsx
    FlightDetailsPage.jsx
    BookingPage.jsx
    ExplorePage.jsx
    TrackedFlightsPage.jsx
    NotFoundPage.jsx
    ErrorPage.jsx
  components/
    layout/      Navbar, NavTabs, NavTab, Logo, Footer
    search/      SearchForm, TripTypeSelect, PassengerSelect, CabinSelect,
                 AirportInput, DatePicker, SwapButton
    results/     ResultsList, FlightCard, FiltersBar, FilterChip,
                 SortTabs, PriceInsights, ResultsSkeleton, EmptyState
    flight/      ItineraryTimeline, LegCard, LayoverRow, FareOptions
    booking/     PassengerForm, BookingSummary
    explore/     DestinationCard, DestinationGrid
    ui/          Button, IconButton, Dropdown, Popover, Modal, Spinner, Badge
  hooks/
    useFlightSearch.js     # results for current URL params
    useFlight.js           # one flight by id
    useAirportSearch.js    # autocomplete
    useDebounce.js
    useClickOutside.js
  context/
    TrackedFlightsContext.jsx
  services/
    flightService.js       # the ONLY data entry point (mock now, API later)
  mocks/
    airports.json
    airlines.json
    flights.js             # generator for deterministic fake flights
  lib/
    searchParams.js
    format.js              # price, duration, time formatting
  __tests__/ (or colocated *.test.jsx)
public/
  hero-illustration.svg
  tail-plane-favicon.svg
```

The current `Navbar`, `Logo` and `Hero` in `App.js` move into `components/layout/` and `pages/HomePage.jsx`. `App.js` goes away once `router.jsx` exists.

---

## 5. Pages and components

### 5.1 RootLayout
- **Navbar:** Logo (links to `/`), `NavTabs` with `NavLink`s to Flights (`/`), Explore (`/explore`), Tracked (`/tracked`). Active tab is styled through `NavLink`'s `isActive`. On mobile, tabs collapse into a menu button.
- **Main:** `<Outlet />` inside `<main>`.
- **Footer:** simple links and a "demo data" note.
- Scrolls to top on route change (`<ScrollRestoration />`).

### 5.2 HomePage (`/`)
- `Hero`: existing illustration + "Flights" heading.
- `SearchForm` (variant `"hero"`):
  - Row 1: `TripTypeSelect` (Round trip / One way), `PassengerSelect` (popover with +/- counters, max 9 total, infants ≤ adults), `CabinSelect`.
  - Row 2: `AirportInput` from, `SwapButton`, `AirportInput` to, `DatePicker` (depart / return range).
  - Submit "Search" → `navigate('/search?' + buildSearchParams(form))`.
  - Validation: both airports set and different, depart not in the past, return ≥ depart.
- "Popular destinations" grid of `DestinationCard`s linking to prefilled searches.

### 5.3 SearchResultsPage (`/search`)
- Compact `SearchForm` (variant `"compact"`) prefilled from the URL.
- `FiltersBar`: chips for Stops, Airlines, Price, Times. Each opens a `Popover`; changes update the URL.
- `SortTabs`: Best / Cheapest / Fastest.
- `PriceInsights`: "Prices are currently low/typical/high" from mock data.
- `ResultsList` of `FlightCard`s.
  - **FlightCard:** airline logo + name, depart–arrive times, duration, stops (with layover airports), price, track (star) button. Click opens `/flights/:id`, keeping search params in `location.state` so the details page can link back.
- States: loading → `ResultsSkeleton`; no results → `EmptyState` with "clear filters"; bad params → inline error + form.

### 5.4 FlightDetailsPage (`/flights/:flightId`)
- Reads `flightId` with `useParams`, data from `useFlight(id)`.
- `ItineraryTimeline` of `LegCard`s (times, airports, flight number, aircraft) and `LayoverRow`s (duration, airport).
- `FareOptions`: Basic / Standard / Flex cards with what's included and price. "Select" → `/booking/:flightId?fare=standard`.
- Track button; "Back to results" uses saved search state or falls back to `/`.
- Unknown id → not-found message within the page.

### 5.5 BookingPage (`/booking/:flightId`)
- `PassengerForm`: one block per passenger (count from search state, default 1): name, date of birth, email. Client-side validation only.
- `BookingSummary`: flight, fare, price breakdown.
- "Continue" shows a confirmation modal saying this is a demo. **No payment fields.**

### 5.6 ExplorePage (`/explore`)
- Origin picker (defaults to last searched origin).
- `DestinationGrid` of cards: city, image, cheapest mock price, dates. Click → `/search?...`.
- A map view is a later addition.

### 5.7 TrackedFlightsPage (`/tracked`)
- List of tracked flights from `TrackedFlightsContext`, each linking to `/flights/:id`, with a remove button.
- Empty state links back to search.

### 5.8 NotFoundPage / ErrorPage
- 404: message + link home.
- ErrorPage: uses `useRouteError()`, shows a short message and a retry/home link.

---

## 6. State management

| State | Where it lives | Why |
|---|---|---|
| Search criteria, filters, sort | URL query params | Shareable, survives refresh, back button works |
| Form input while typing | Local `useState` in `SearchForm` | Only becomes URL state on submit |
| Results, single flight | `useFlightSearch` / `useFlight` hooks (local state + effect) | Simple; swap for TanStack Query when a real API arrives |
| Tracked flights | `TrackedFlightsContext` + `localStorage` | Shared across pages, persists between visits |
| Popover/modal open | Local `useState` | UI-only |

No Redux or other global store is needed for this phase.

Hook shape (same for all data hooks):

```js
const { data, status, error } = useFlightSearch(params);
// status: 'idle' | 'loading' | 'success' | 'error'
```

---

## 7. Mock data layer

All data goes through `src/services/flightService.js`. Components and hooks never import mock files directly. When the backend is built, only this file changes.

```js
// src/services/flightService.js
export async function searchFlights(params) {}   // → Flight[]
export async function getFlight(id) {}           // → Flight | null
export async function searchAirports(query) {}   // → Airport[]
export async function getPopularDestinations(origin) {} // → Destination[]
```

- Mock functions add a 300–800 ms random delay so loading states are visible.
- `flights.js` generates flights from a seed of `from + to + date`, so the same search always gives the same results (stable ids too, so `/flights/:id` works after refresh).
- Filtering and sorting happen in the service, mimicking what an API would do.

### Data shapes

```ts
type Airport = { code: string; name: string; city: string; country: string };

type Airline = { code: string; name: string; logo: string };

type Leg = {
  flightNumber: string;
  airline: Airline;
  from: Airport; to: Airport;
  departAt: string;  // ISO datetime
  arriveAt: string;
  durationMin: number;
  aircraft?: string;
};

type Flight = {
  id: string;
  legs: Leg[];                 // 1 leg = nonstop
  layovers: { airport: Airport; durationMin: number }[];
  totalDurationMin: number;
  stops: number;
  price: { amount: number; currency: 'USD' };
  cabin: 'economy' | 'premium' | 'business' | 'first';
  fares: { id: string; name: string; price: number; includes: string[] }[];
  emissionsKg?: number;
};
```

---

## 8. Styling and theming

- Tailwind for layout and spacing; colours come from CSS variables already in `index.css` (`--color-primary`, `--color-background-*`, etc.). Expose them to Tailwind:

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: 'var(--color-primary)',
      'primary-light': 'var(--color-primary-light)',
      bg: { 100: 'var(--color-background-100)', 500: 'var(--color-background-500)', 900: 'var(--color-background-900)' },
      text: { DEFAULT: 'var(--color-text)', dark: 'var(--color-text-dark)' },
    },
  },
},
```

- Note: `html { font-size: 62.5% }` makes `1rem = 10px`, which shrinks all Tailwind rem-based sizes. Either drop that rule, or accept smaller Tailwind spacing. **Recommendation: drop it** and use Tailwind's scale.
- Dark theme first (matches current colours). A light theme can be added later by redefining the variables under a `[data-theme="light"]` selector.
- Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`). Search form stacks vertically below `md`; filters scroll horizontally on mobile.

---

## 9. Accessibility

- Semantic landmarks: `<nav>`, `<main>`, `<footer>`; one `<h1>` per page.
- `AirportInput` follows the ARIA combobox pattern (arrow keys, Enter, Escape).
- Popovers and modals trap focus and close on Escape; focus returns to the trigger.
- All icon-only buttons get `aria-label`s (swap, track, close).
- Results count announced with an `aria-live="polite"` region after each search.
- Colour contrast at least WCAG AA against the dark backgrounds.
- Fix existing markup: `role='image'` → `role='img'` (or drop the wrapper span), and `alt` text on the logo should match the brand name.

---

## 10. Testing

| Level | What | Tool |
|---|---|---|
| Unit | `searchParams.js` parse/build/validate, `format.js`, mock generator determinism | Jest |
| Component | `SearchForm` validation and submit URL, `PassengerSelect` limits, `FlightCard` render, `FiltersBar` updates URL | RTL + user-event |
| Route | Render router with `createMemoryRouter` at each path; 404 for unknown path; `/search` with bad params shows error | RTL |
| Flow | Home → search → details → booking, back button keeps filters | RTL (later Playwright) |

Target: every route has at least one render test; `searchParams.js` fully covered.

---

## 11. Milestones

1. **Setup:** install router, icons, date-fns, testing libs; fix `index.html`/manifest; move Tailwind directives; create folders.
2. **Shell:** `RootLayout`, Navbar with tabs, Footer, all routes with placeholder pages, 404/error pages.
3. **Search:** `SearchForm` and its inputs, `searchParams.js`, mock airports + autocomplete.
4. **Results:** mock flight generator, `flightService`, `ResultsList`, `FlightCard`, filters, sort, loading/empty states.
5. **Details & booking:** itinerary timeline, fare options, booking form + summary.
6. **Explore & tracked:** destination grid, tracked-flights context with `localStorage`.
7. **Polish:** responsive pass, accessibility pass, tests.

---

## 12. Open questions

- Currency: USD only, or allow switching later?
- Should the booking page exist at all in this phase, or stop at flight details?
- Explore map: which library (Leaflet / MapLibre) when we get there?
- Stay on Create React App, or move to Vite? CRA is no longer maintained; moving early is cheaper than moving later.
