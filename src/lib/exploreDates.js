import {
  addDays,
  format,
  isBefore,
  nextFriday,
  isFriday,
  parseISO,
  startOfToday,
} from 'date-fns';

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

const LENGTH_NIGHTS = { weekend: 2, '1week': 7, '2weeks': 14 };

function whenLabel(when) {
  if (when === 'next6') return 'the next 6 months';
  return format(parseISO(when), 'MMMM');
}

export function flexibleLabel(dates, trip) {
  if (trip === 'oneway') return `Trip in ${whenLabel(dates.when)}`;
  return `${LENGTH_LABELS[dates.length]} trip in ${whenLabel(dates.when)}`;
}

const toDateString = (date) => format(date, 'yyyy-MM-dd');

// The first day a flexible trip could start.
function flexibleStart(when) {
  const today = startOfToday();
  if (when === 'next6') return addDays(today, 30);

  const firstOfMonth = parseISO(`${when}-01`);
  const tomorrow = addDays(today, 1);
  return isBefore(firstOfMonth, tomorrow) ? tomorrow : firstOfMonth;
}

// Turns the date field's value into real dates: "1 week in January" becomes
// { depart: '2027-01-01', returnDate: '2027-01-08' }. One-way has no return.
export function resolveTripDates(dates, trip = 'round') {
  let depart;
  let returnDate;

  if (dates.mode === 'specific') {
    depart = dates.depart;
    // Picked as one-way and then switched to round trip: assume a week
    returnDate = dates.returnDate ?? addDays(depart, 7);
  } else {
    depart = flexibleStart(dates.when);
    if (trip === 'round' && dates.length === 'weekend' && !isFriday(depart)) {
      depart = nextFriday(depart);
    }
    returnDate = addDays(depart, LENGTH_NIGHTS[dates.length]);
  }

  return {
    depart: toDateString(depart),
    returnDate: trip === 'oneway' ? null : toDateString(returnDate),
  };
}
