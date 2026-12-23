import { useState } from 'react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  startOfMonth,
  startOfToday,
} from 'date-fns';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

// Monday first, like Google
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// ─────────────────────────────────────────────
// ONE month. No state: everything comes from props.
// ─────────────────────────────────────────────
function MonthGrid({ month, draft, onDayClick }) {
  const today = startOfToday();
  const days = eachDayOfInterval({ start: month, end: endOfMonth(month) });

  // getDay: Sunday = 0 … Saturday = 6. Shift so Monday = 0 … Sunday = 6.
  // That number is how many empty cells go before day 1.
  const blanks = (getDay(month) + 6) % 7;

  const { depart, returnDate } = draft;
  const hasRange = depart && returnDate;

  function isPast(day) {
    return isBefore(day, today);
  }

  function isEndpoint(day) {
    return (
      (depart && isSameDay(day, depart)) ||
      (returnDate && isSameDay(day, returnDate))
    );
  }

  function isInRange(day) {
    return (
      hasRange && isWithinInterval(day, { start: depart, end: returnDate })
    );
  }

  // The light band behind the range. It sits on the cell, so the days join up.
  function cellClass(day) {
    if (!isInRange(day)) return 'py-0.5';
    let rounded = '';
    if (isSameDay(day, depart)) rounded = 'rounded-l-full';
    if (isSameDay(day, returnDate)) rounded += ' rounded-r-full';
    return `py-0.5 bg-accent-bg ${rounded}`;
  }

  // The circle for the day itself. Most specific case first.
  function dayClass(day) {
    const base =
      'mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors';
    if (isPast(day)) return `${base} cursor-default text-ink-muted opacity-40`;
    if (isEndpoint(day)) return `${base} bg-accent font-medium text-surface`;
    // In-range days look normal here: their band comes from cellClass
    return `${base} text-ink hover:bg-surface-hover`;
  }

  return (
    <div className='min-w-0 flex-1'>
      <h3 className='mb-3 text-center text-lg text-ink'>
        {format(month, 'MMMM yyyy')}
      </h3>

      <div className='grid grid-cols-7 text-center'>
        {WEEKDAYS.map((weekday, i) => (
          // Index as key: 'T' and 'S' appear twice
          <div key={i} className='py-2 text-xs text-ink-muted'>
            {weekday}
          </div>
        ))}
        Empty cells push day 1 into the right weekday column
        {Array.from({ length: blanks }, (_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map((day) => (
          <div key={day.toISOString()} className={cellClass(day)}>
            <button
              type='button'
              disabled={isPast(day)}
              aria-pressed={Boolean(isEndpoint(day))}
              aria-label={format(day, 'EEEE d MMMM yyyy')}
              onClick={() => onDayClick(day)}
              className={dayClass(day)}>
              {format(day, 'd')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// TWO months + arrows + the click rules.
// `draft` / `onChange` come from ExploreDatePicker (specificDraft / setSpecificDraft).
// ─────────────────────────────────────────────
export default function SpecificCalendar({ draft, onChange, trip }) {
  // The only state here: which month is shown first.
  // A function as the initial value runs once, on the first render only.
  const [viewMonth, setViewMonth] = useState(() =>
    startOfMonth(draft.depart ?? new Date()),
  );
  const nextMonth = addMonths(viewMonth, 1); // derived, not state
  const atCurrentMonth = isSameMonth(viewMonth, new Date());

  function handleDayClick(day) {
    // Only one case keeps the old departure: choosing a return after it.
    const pickingReturn =
      trip === 'round' &&
      draft.depart &&
      !draft.returnDate &&
      isAfter(day, draft.depart);

    if (pickingReturn) {
      onChange({ ...draft, returnDate: day });
    } else {
      // One way, first click, a day before the departure,
      // or a third click on a finished range: start fresh.
      onChange({ depart: day, returnDate: null });
    }
  }

  const hint = !draft.depart
    ? 'Choose a departure date'
    : trip === 'round' && !draft.returnDate
      ? 'Now choose a return date'
      : null;

  return (
    <div>
      <div className='mb-2 flex items-center justify-between'>
        <button
          type='button'
          aria-label='Previous month'
          disabled={atCurrentMonth}
          onClick={() => setViewMonth((m) => addMonths(m, -1))}
          className='rounded-full p-2 text-2xl text-ink hover:bg-surface-hover disabled:opacity-30 disabled:hover:bg-transparent'>
          <MdChevronLeft />
        </button>
        <p className='text-sm text-ink-muted' aria-live='polite'>
          {hint}
        </p>
        <button
          type='button'
          aria-label='Next month'
          onClick={() => setViewMonth((m) => addMonths(m, 1))}
          className='rounded-full p-2 text-2xl text-ink hover:bg-surface-hover'>
          <MdChevronRight />
        </button>
      </div>

      <div className='flex flex-col gap-8 sm:flex-row'>
        <MonthGrid
          month={viewMonth}
          draft={draft}
          onDayClick={handleDayClick}
        />
        <MonthGrid
          month={nextMonth}
          draft={draft}
          onDayClick={handleDayClick}
        />
      </div>
    </div>
  );
}
