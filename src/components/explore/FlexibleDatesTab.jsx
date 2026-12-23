import { useMemo } from 'react';
import { addMonths, format, startOfMonth } from 'date-fns';
import { MdCheck } from 'react-icons/md';

const LENGTHS = [
  { value: 'weekend', label: 'Weekend' },
  { value: '1week', label: '1 week' },
  { value: '2weeks', label: '2 weeks' },
];

function Chip({ selected, onClick, children }) {
  return (
    <button
      type='button'
      aria-pressed={selected}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium 
        ${selected ? 'bg-surface text-ink' : 'border-line-strong text-ink hover:bg-surface-hover'}`}>
      {selected && <MdCheck />}
      {children}
    </button>
  );
}

export default function FlexibleDatesTab({ draft, onChange, trip }) {
  const whenOptions = useMemo(() => {
    const thisMonth = startOfMonth(new Date());
    const months = Array.from({ length: 6 }, (_, i) => {
      const month = addMonths(thisMonth, i);
      return { value: format(month, 'yyyy-MM'), label: format(month, 'MMMM') };
    });
    return [{ value: 'next6', label: 'Next 6 months' }, ...months];
  }, []);

  return (
    <div className='flex flex-col items-center gap-6 py-6'>
      <div className='flex flex-wrap justify-center gap-3'>
        {whenOptions.map((option) => (
          <Chip
            key={option.value}
            selected={draft.when === option.value}
            onClick={() => onChange({ ...draft, when: option.value })}>
            {option.label}
          </Chip>
        ))}
      </div>
      <div className='flex flex-wrap justify-center gap-3'>
        {trip === 'round' &&
          LENGTHS.map((option) => (
            <Chip
              key={option.value}
              selected={draft.length === option.value}
              onClick={() => onChange({ ...draft, length: option.value })}>
              {option.label}
            </Chip>
          ))}
      </div>
    </div>
  );
}
