import { useEffect, useState } from 'react';
import { findAirport, findNearestAirport } from '../services/flightService';
import { readStorage, writeStorage } from '../lib/storage';

const STORAGE_KEY = 'bradsman.homeAirport';

// The "Where from" airport. It works like useState, but it starts with the
// airport nearest to the user. Only the airport code is saved, never the location.
export default function useHomeAirport() {
  const [airport, setAirport] = useState(
    () => findAirport(readStorage(STORAGE_KEY, null)) ?? null,
  );

  useEffect(() => {
    if (findAirport(readStorage(STORAGE_KEY, null))) return undefined;
    if (!navigator.geolocation) return undefined;

    let ignore = false;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (ignore) return;
        const nearest = findNearestAirport({
          lat: coords.latitude,
          lng: coords.longitude,
        });
        if (!nearest) return;
        writeStorage(STORAGE_KEY, nearest.code);
        // Keep the user's own choice if they picked a city while we waited
        setAirport((current) => current ?? nearest);
      },
      () => {}, // The user said no, or it failed: keep the empty state
      { timeout: 10000, maximumAge: 3600000 },
    );
    return () => {
      ignore = true;
    };
  }, []);

  return [airport, setAirport];
}
