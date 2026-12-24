import { addDays, format } from 'date-fns';
import airports from '../mocks/airports.json';
import { DEALS, DEPARTURE_CITIES, POPULAR_DESTINATIONS } from '../mocks/homeContent';
import { EXPLORE_DESTINATIONS } from '../mocks/exploreDestinations';
import { DEFAULT_DATES, resolveTripDates } from '../lib/exploreDates';
import { distanceKm } from '../lib/geo';

const CURRENCY = 'NGN';

function delay() {
  return new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));
}

export function findAirport(code) {
  return airports.find((airport) => airport.code === code);
}

// Returns undefined when every airport is further away than maxKm.
export function findNearestAirport(position, maxKm = 500) {
  const [nearest] = airports
    .map((airport) => ({ airport, km: distanceKm(position, airport) }))
    .filter(({ km }) => km <= maxKm)
    .sort((a, b) => a.km - b.km);
  return nearest?.airport;
}

function tripDates({ departIn, nights }) {
  const depart = addDays(new Date(), departIn);
  return {
    depart: format(depart, 'yyyy-MM-dd'),
    returnDate: format(addDays(depart, nights), 'yyyy-MM-dd'),
  };
}

export const DEFAULT_ORIGIN = findAirport('LOS');
export const departureCities = DEPARTURE_CITIES.map(findAirport);

export async function searchAirports(query = '') {
  await delay();
  const text = query.trim().toLowerCase();
  if (!text) return airports;
  return airports.filter((airport) =>
    `${airport.city} ${airport.code} ${airport.name} ${airport.country}`
      .toLowerCase()
      .includes(text),
  );
}

export async function getCheapFlights(originCode) {
  await delay();
  return DEALS.filter((deal) => deal.from === originCode).map((deal) => ({
    id: `${deal.from}-${deal.to}`,
    from: findAirport(deal.from),
    to: findAirport(deal.to),
    stops: deal.stops,
    price: { amount: deal.price, currency: CURRENCY },
    ...tripDates(deal),
  }));
}

export async function getPopularDestinations(originCode = DEFAULT_ORIGIN.code) {
  await delay();
  return POPULAR_DESTINATIONS.filter((item) => item.to !== originCode).map((item) => ({
    id: item.to,
    from: findAirport(originCode),
    to: findAirport(item.to),
    price: { amount: item.price, currency: CURRENCY },
    ...tripDates(item),
  }));
}

// ─────────────────────────────────────────────
// Explore page. Demo data: replace the insides of getExploreDestinations and
// getDestinationFlights with real API calls later, and return the same shape.
// ─────────────────────────────────────────────

const CABIN_MULTIPLIER = { economy: 1, premium: 1.6, business: 3.2, first: 5 };
const ONE_WAY_MULTIPLIER = 0.55;
const KM_PER_MINUTE = 850 / 60;

const roundTo = (value, step) => Math.round(value / step) * step;

// The demo numbers are for flights from Lagos, so shift them by how much
// nearer or further the chosen city is.
function toExploreOffer(item, from, { trip, cabin, dates }) {
  const to = findAirport(item.to);
  const km = distanceKm(from, to);
  const kmFromLagos = distanceKm(DEFAULT_ORIGIN, to);

  const priceScale = (800 + km) / (800 + kmFromLagos);
  const tripScale = trip === 'oneway' ? ONE_WAY_MULTIPLIER : 1;
  const amount = item.price * priceScale * tripScale * CABIN_MULTIPLIER[cabin];
  const duration = item.duration + (km - kmFromLagos) / KM_PER_MINUTE;

  return {
    id: item.to,
    from,
    to,
    price: { amount: roundTo(amount, 500), currency: CURRENCY },
    stops: item.stops,
    duration: Math.max(50, roundTo(duration, 5)),
    airline: item.airline,
    ...resolveTripDates(dates, trip),
  };
}

// Best first: half popularity (the order of the data), a quarter price,
// a quarter travel time.
function rankOffers(offers) {
  const positions = (getValue) =>
    new Map(
      [...offers]
        .sort((a, b) => getValue(a) - getValue(b))
        .map((offer, index) => [offer.id, index]),
    );
  const byPrice = positions((offer) => offer.price.amount);
  const byDuration = positions((offer) => offer.duration);
  const score = new Map(
    offers.map((offer, popularity) => [
      offer.id,
      popularity * 2 + byPrice.get(offer.id) + byDuration.get(offer.id),
    ]),
  );
  return [...offers].sort((a, b) => score.get(a.id) - score.get(b.id));
}

// Every destination from one city, best first. Prices are per person.
export async function getExploreDestinations(
  fromCode,
  { dates = DEFAULT_DATES, trip = 'round', cabin = 'economy' } = {},
) {
  await delay();
  const from = findAirport(fromCode);
  const offers = EXPLORE_DESTINATIONS.filter((item) => item.to !== fromCode).map((item) =>
    toExploreOffer(item, from, { trip, cabin, dates }),
  );
  return rankOffers(offers);
}

const DOMESTIC_AIRLINES = ['Ibom Air', 'Air Peace', 'United Nigeria'];
const WORLD_AIRLINES = ['Ethiopian Airlines', 'Qatar Airways', 'Turkish Airlines'];

// The 3 best flights for one route, cheapest first. The first one always
// matches the price on the destination's card.
export async function getDestinationFlights(
  fromCode,
  toCode,
  { dates = DEFAULT_DATES, trip = 'round', cabin = 'economy' } = {},
) {
  await delay();
  const from = findAirport(fromCode);
  const item = EXPLORE_DESTINATIONS.find((destination) => destination.to === toCode);
  const best = toExploreOffer(item, from, { trip, cabin, dates });

  const isDomestic = from.country === best.to.country;
  const otherAirlines = (isDomestic ? DOMESTIC_AIRLINES : WORLD_AIRLINES).filter(
    (airline) => airline !== best.airline,
  );
  const options = [
    { airline: best.airline, priceScale: 1, durationScale: 1 },
    { airline: otherAirlines[0], priceScale: 1.06, durationScale: 0.96 },
    { airline: otherAirlines[1], priceScale: 1.14, durationScale: 0.9 },
  ];

  return options.map((option) => ({
    ...best,
    id: `${fromCode}-${toCode}-${option.airline}`,
    airline: option.airline,
    price: {
      amount: roundTo(best.price.amount * option.priceScale, 500),
      currency: CURRENCY,
    },
    duration: Math.max(45, roundTo(best.duration * option.durationScale, 5)),
  }));
}
