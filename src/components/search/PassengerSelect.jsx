import { useId, useState } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import { MdAdd, MdArrowDropDown, MdPersonOutline, MdRemove } from 'react-icons/md';

const MAX_PASSENGERS = 9;

const ROWS = [
  { key: 'adults', label: 'Adults', hint: '12+ years' },
  { key: 'children', label: 'Children', hint: '2–11 years' },
  { key: 'infants', label: 'Infants', hint: 'Under 2, on lap' },
];

export default function PassengerSelect({ value, onChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const popoverId = useId();
  const isOpen = Boolean(anchorEl);
  const total = value.adults + value.children + value.infants;

  function canIncrease(key) {
    if (total >= MAX_PASSENGERS) return false;
    return key !== 'infants' || value.infants < value.adults;
  }

  function canDecrease(key) {
    if (key === 'adults') return value.adults > Math.max(1, value.infants); 
    return value[key] > 0;
  }

  function change(key, amount) {
    onChange({ ...value, [key]: value[key] + amount });
  }

  return (
    <>
      <Button
        color='inherit'
        size='small'
        startIcon={<MdPersonOutline />}
        endIcon={<MdArrowDropDown />}
        aria-label={`Passengers: ${total}`}
        aria-haspopup='dialog'
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}>
        {total}
      </Button>

      <Popover
        id={popoverId}
        open={isOpen}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
        <div className='w-72 p-4'>
          <ul className='space-y-3'>
            {ROWS.map((row) => (
              <li key={row.key} className='flex items-center justify-between'>
                <span>
                  <span className='block text-sm text-ink'>{row.label}</span>
                  <span className='block text-xs text-ink-muted'>{row.hint}</span>
                </span>
                <span className='flex items-center gap-2'>
                  <IconButton
                    size='small'
                    color='primary'
                    aria-label={`Remove one from ${row.label}`}
                    disabled={!canDecrease(row.key)}
                    onClick={() => change(row.key, -1)}>
                    <MdRemove />
                  </IconButton>
                  <span aria-live='polite' className='w-5 text-center text-sm text-ink'>
                    {value[row.key]}
                  </span>
                  <IconButton
                    size='small'
                    color='primary'
                    aria-label={`Add one to ${row.label}`}
                    disabled={!canIncrease(row.key)}
                    onClick={() => change(row.key, 1)}>
                    <MdAdd />
                  </IconButton>
                </span>
              </li>
            ))}
          </ul>
          <div className='mt-4 flex justify-end'>
            <Button size='small' onClick={() => setAnchorEl(null)}>
              Done
            </Button>
          </div>
        </div>
      </Popover>
    </>
  );
}
