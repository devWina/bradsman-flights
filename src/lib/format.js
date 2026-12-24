import { format, isSameMonth, parseISO } from 'date-fns';

// display: 'symbol' → ₦1,450,000, 'code' → NGN 1,450,000
export function formatPrice({ amount, currency }, display = 'symbol') {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    currencyDisplay: display,
    maximumFractionDigits: 0,
  }).format(amount);
}

// '24 – 30 Dec', or '28 Dec – 4 Jan' across two months.
// One-way trips have no return date, so they show a single day.
export function formatDateRange(depart, returnDate) {
  const start = parseISO(depart);
  if (!returnDate) return format(start, 'd MMM');

  const end = parseISO(returnDate);
  const startFormat = isSameMonth(start, end) ? 'd' : 'd MMM';
  return `${format(start, startFormat)} – ${format(end, 'd MMM')}`;
}

export function formatStops(stops) {
  if (stops === 0) return 'Non-stop';
  return stops === 1 ? '1 stop' : `${stops} stops`;
}

// 400 → '6 hrs 40 min'
export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hr' : 'hrs'}`);
  if (rest > 0) parts.push(`${rest} min`);
  return parts.join(' ');
}
