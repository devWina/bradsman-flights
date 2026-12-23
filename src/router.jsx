import { createBrowserRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import FlightDetailsPage from './pages/FlightDetailsPage';
import BookingPage from './pages/BookingPage';
import ExplorePage from './pages/ExplorePage';
import ExploreHome from './components/explore/ExploreHome';
import DestinationView from './components/explore/DestinationView';
import TrackedFlightsPage from './pages/TrackedFlightsPage';
import NotFoundPage from './pages/NotFoundPage';
import StudyRoute from './pages/StudyRoute';
import HotelPage from './pages/HotelPage';
import AirbnbPage from './pages/AirbnbPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchResultsPage /> },
      { path: 'flights/:flightId', element: <FlightDetailsPage /> },
      { path: 'booking/:flightId', element: <BookingPage /> },
      {
        path: 'explore',
        element: <ExplorePage />,
        children: [
          { index: true, element: <ExploreHome /> }, // exactly /explore
          { path: ':code', element: <DestinationView /> }, // /explore/anything
        ],
      },
      { path: 'hotel', element: <HotelPage /> },
      { path: 'rentals', element: <AirbnbPage /> },
      { path: 'tracked', element: <TrackedFlightsPage /> },
      { path: 'study', element: <StudyRoute /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
