import { format } from 'date-fns';
import { MdCalendarToday } from 'react-icons/md';
import { flexibleLabel } from '../../lib/exploreDates';

export default function ExplorePageDateField({ value, trip, onClick }) {
  return (
    <button
      type='button'
      onClick={onClick}
      className='mt-3 flex w-full items-center gap-4 rounded border border-line-strong px-4 py-4 text-left hover:border-ink-muted'>
      <MdCalendarToday />

      {value.mode === 'flexible' ? (
        <span className='text-ink-muted'>{flexibleLabel(value, trip)}</span>
      ) : (
        <span className='flex flex-1 items-center'>
          <span>{format(value.depart, 'EEE d MMM')}</span>

          {trip === 'round' && (
            <>
              <span className='ml-8 mx-4 h-6 w-px bg-line-strong' />
              <span>{format(value.returnDate, 'EEE d MMM')}</span>
            </>
          )}
        </span>
      )}
    </button>
  );
}
