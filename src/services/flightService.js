import { addDays, format } from 'date-fns';
import airports from '../mocks/airports.json';
import { DEALS, DEPARTURE_CITIES, POPULAR_DESTINATIONS } from '../mocks/homeContent';

const CURRENCY = 'NGN';

function delay() {
  return new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));
}

function findAirport(code) {
  return airports.find((airport) => airport.code === code);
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
