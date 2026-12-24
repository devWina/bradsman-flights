export const DEFAULT_FILTERS = {
  maxStops: null, // null = any. 0 means non-stop, so always check `!== null`.
  maxPrice: null,
  airlines: [], // empty = every airline
  maxDuration: null, // minutes
};

export function filterDestinations(destinations, filters) {
  const { maxStops, maxPrice, airlines, maxDuration } = filters;
  return destinations.filter(
    (item) =>
      (maxStops === null || item.stops <= maxStops) &&
      (maxPrice === null || item.price.amount <= maxPrice) &&
      (airlines.length === 0 || airlines.includes(item.airline)) &&
      (maxDuration === null || item.duration <= maxDuration),
  );
}

export function countActiveFilters({ maxStops, maxPrice, airlines, maxDuration }) {
  return [
    maxStops !== null,
    maxPrice !== null,
    airlines.length > 0,
    maxDuration !== null,
  ].filter(Boolean).length;
}
