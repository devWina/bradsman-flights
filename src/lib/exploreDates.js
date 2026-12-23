import { format, parseISO } from 'date-fns';

export const DEFAULT_DATES = {
  mode: 'flexible',
  when: 'next6',
  length: '1week',
};

const LENGTH_LABELS = {
  weekend: 'Weekend',
  '1week': '1-week',
  '2weeks': '2-week',
};

function whenLabel(when) {
  if (when === 'next6') return 'the next 6 months';
  return format(parseISO(when), 'MMMM');
}

export function flexibleLabel(dates, trip) {
  if (trip === 'oneway') return `Trip in ${whenLabel(dates.when)}`;
  return `${LENGTH_LABELS[dates.length]} trip in ${whenLabel(dates.when)}`;
}
