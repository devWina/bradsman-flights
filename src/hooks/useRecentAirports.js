import { useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';

const STORAGE_KEY = 'bradsman.recentAirports';
const MAX_RECENT = 5;

const readCodes = () => {
  const codes = readStorage(STORAGE_KEY, []);
  return Array.isArray(codes) ? codes : [];
};

// The last airports the user picked, as codes, newest first.
export default function useRecentAirports() {
  const [recentCodes, setRecentCodes] = useState(readCodes);

  function addRecent(code) {
    // Read again: another airport input may have saved something since.
    const next = [code, ...readCodes().filter((item) => item !== code)].slice(
      0,
      MAX_RECENT,
    );
    writeStorage(STORAGE_KEY, next);
    setRecentCodes(next);
  }

  function refreshRecent() {
    setRecentCodes(readCodes());
  }

  return { recentCodes, addRecent, refreshRecent };
}
