import { createBrowserRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import FlightDetailsPage from './pages/FlightDetailsPage';
import BookingPage from './pages/BookingPage';
import ExplorePage from './pages/ExplorePage';
import TrackedFlightsPage from './pages/TrackedFlightsPage';
import NotFoundPage from './pages/NotFoundPage';

 
export const router = createBrowserRouter([
  {
    path:'/',
    element:<RootLayout/>,
    children:[
      {index:true, element: <HomePage/>},
      {path:'search', element: <SearchResultsPage/>},
      {path:'flights/:flightId', element: <FlightDetailsPage/>},
      {path:'booking/:flightId', element: <BookingPage/>},
      {path:'explore', element: <ExplorePage/>},
      {path:'tracked', element: <TrackedFlightsPage/>},
      {path:'*', element: <NotFoundPage/>},
    ]
  }
]) 
