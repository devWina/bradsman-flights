import { format, parseISO } from 'date-fns';

export function formatPrice({ amount, currency }) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateRange(depart, returnDate) {
  return `${format(parseISO(depart), 'd MMM')} – ${format(parseISO(returnDate), 'd MMM')}`;
}

export function formatStops(stops) {
  if (stops === 0) return 'Non-stop';
  return stops === 1 ? '1 stop' : `${stops} stops`;
}
