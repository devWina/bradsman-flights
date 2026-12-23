import { createContext, useContext, useState } from 'react';
import { DEFAULT_DATES } from '../lib/exploreDates';

export const DEFAULT_FILTERS = {
  maxStops: null,
  maxPrice: null,
  airlines: [],
  maxDuration: null,
};

const ExploreSearchContext = createContext(null);

export function ExploreSearchProvider({ children }) {
  const [trip, setTrip] = useState('round');
  const [cabin, setCabin] = useState('economy');
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [dates, setDates] = useState(DEFAULT_DATES);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const value = {
    trip,
    setTrip,
    cabin,
    setCabin,
    passengers,
    setPassengers,
    from,
    setFrom,
    to,
    setTo,
    dates,
    setDates,
    filters,
    setFilters,
  };

  return <ExploreSearchContext value={value}>{children}</ExploreSearchContext>;
}

export function useExploreSearch() {
  const context = useContext(ExploreSearchContext);
  if (!context) {
    throw new Error(
      'useExploreSearch must be used inside ExploreSearchProvider',
    );
  }

  return context;
}
