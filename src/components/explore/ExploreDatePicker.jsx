import { useState } from 'react';
import Popover from '@mui/material/Popover';
import ExploreDateField from './ExploreDateField';
import { DEFAULT_DATES } from '../../lib/exploreDates';
import FlexibleDatesTab from './FlexibleDatesTab';
import SpecificCalendar from './SpecificCalendar';

const DEFAULT_FLEX = { when: DEFAULT_DATES.when, length: DEFAULT_DATES.length };
const EMPTY_SPECIFIC = { depart: null, returnDate: null };

const TABS = [
  { value: 'specific', label: 'Specific dates' },
  { value: 'flexible', label: 'Flexible dates' },
];

export default function ExploreDatePicker({ value, trip, onChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  const [tab, setTab] = useState(value.mode);
  const [flexDraft, setFlexDraft] = useState(DEFAULT_FLEX);
  const [specificDraft, setSpecificDraft] = useState(EMPTY_SPECIFIC);

  function open(e) {
    setTab(value.mode);
    if (value.mode === 'flexible') {
      setFlexDraft({ when: value.when, length: value.length });
      setSpecificDraft(EMPTY_SPECIFIC);
    } else {
      setSpecificDraft({ depart: value.depart, returnDate: value.returnDate });
      setFlexDraft(DEFAULT_FLEX);
    }
    setAnchorEl(e.currentTarget);
  }
  function close() {
    setAnchorEl(null);
  }
  function reset() {
    setFlexDraft(DEFAULT_FLEX);
    setSpecificDraft(EMPTY_SPECIFIC);
  }

  const canSave =
    tab === 'flexible' ||
    Boolean(
      specificDraft.depart && (trip === 'oneway' || specificDraft.returnDate),
    );

  function done() {
    const next =
      tab === 'flexible'
        ? { mode: 'flexible', ...flexDraft }
        : { mode: 'specific', ...specificDraft };

    onChange(next);
    close();
  }

  return (
    <>
      <ExploreDateField value={value} trip={trip} onClick={open} />

      <Popover
        open={isOpen}
        anchorEl={anchorEl}
        onClose={close}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}>
        <div className='w-[min(90vw,56rem)]'>
          {/* Tabs */}
          <div
            role='tablist'
            className='flex justify-center border-b border-line'>
            {TABS.map((t) => (
              <button
                key={t.value}
                type='button'
                role='tab'
                aria-selected={tab === t.value}
                onClick={() => setTab(t.value)}
                className={`transition-colors duration-300 ease-in-out px-6 py-4 text-base font-medium 
                ${
                  tab === t.value
                    ? 'border-b-2 border-accent bg-accent-bg text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className='p-6'>
            {tab === 'flexible' ? (
              <FlexibleDatesTab
                draft={flexDraft}
                onChange={setFlexDraft}
                trip={trip}
              />
            ) : (
              <SpecificCalendar
                draft={specificDraft}
                onChange={setSpecificDraft}
                trip={trip}
              />
            )}
          </div>

          {/* footer */}
          <div className='flex justify-end gap-2 border-t border-line p-4'>
            <button
              type='button'
              onClick={reset}
              className='rounded-full px-4 text-accent transition-colors hover:bg-accent-bg'>
              Reset
            </button>
            <button
              disabled={!canSave}
              type='button'
              onClick={done}
              className='rounded-full bg-accent px-6 py-2 text-surface transition-colors hover:bg-accent-bg hover:text-accent disabled:opacity-50'>
              Done
            </button>
          </div>
        </div>
      </Popover>
    </>
  );
}
