import { format } from 'date-fns';

function toDateParam(date) {
  return typeof date === 'string' ? date : format(date, 'yyyy-MM-dd');
}

export function buildSearchParams({
  from,
  to,
  depart,
  returnDate,
  trip = 'round',
  adults = 1,
  children = 0,
  infants = 0,
  cabin = 'economy',
}) {
  const params = new URLSearchParams({ from, to, depart: toDateParam(depart) });
  if (trip === 'round' && returnDate) params.set('return', toDateParam(returnDate));
  params.set('trip', trip);
  params.set('adults', adults);
  params.set('children', children);
  params.set('infants', infants);
  params.set('cabin', cabin);
  return params.toString();
}
