import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import useAsync from '../hooks/useAsync';
import useHomeAirport from '../hooks/useHomeAirport';
import { DEFAULT_DATES } from '../lib/exploreDates';
import { DEFAULT_FILTERS, filterDestinations } from '../lib/exploreFilters';
import { getExploreDestinations } from '../services/flightService';

const NO_DESTINATIONS = [];

const ExploreSearchContext = createContext(null);

export function ExploreSearchProvider({ children }) {
  const [trip, setTrip] = useState('round');
  const [cabin, setCabin] = useState('economy');
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [from, setFrom] = useHomeAirport();
  const [dates, setDates] = useState(DEFAULT_DATES);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Loaded here, once, so the cards and the map can share the same list.
  // useCallback keeps `load` the same function until the search changes, and
  // useAsync fetches again only when it gets a new function.
  const fromCode = from?.code;
  const load = useCallback(
    () =>
      fromCode
        ? getExploreDestinations(fromCode, { dates, trip, cabin })
        : Promise.resolve(NO_DESTINATIONS),
    [fromCode, dates, trip, cabin],
  );
  const { data, status } = useAsync(load);
  const destinations = data ?? NO_DESTINATIONS;

  const visibleDestinations = useMemo(
    () => filterDestinations(destinations, filters),
    [destinations, filters],
  );

  const value = {
    trip,
    setTrip,
    cabin,
    setCabin,
    passengers,
    setPassengers,
    from,
    setFrom,
    dates,
    setDates,
    filters,
    setFilters,
    destinations, // everything from this city (the filters need the full list)
    visibleDestinations, // what's left after filtering
    status,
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
