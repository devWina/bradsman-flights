import { useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { isBefore, isValid, startOfDay } from 'date-fns';
import { MdEast, MdSearch, MdSwapHoriz, MdSyncAlt } from 'react-icons/md';
import Dropdown from '../ui/Dropdown';
import AirportInput from './AirportInput';
import PassengerSelect from './PassengerSelect';
import { DEFAULT_ORIGIN } from '../../services/flightService';
import { buildSearchParams } from '../../lib/searchParams';

export const TRIP_TYPES = [
  { value: 'round', label: 'Round trip' },
  { value: 'oneway', label: 'One way' },
];

export const CABINS = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium economy' },
  { value: 'business', label: 'Business' },
  { value: 'first', label: 'First' },
];

function validate({ from, to, depart, returnDate, trip }) {
  const errors = {};
  const today = startOfDay(new Date());

  if (!from) errors.from = 'Choose where from';
  if (!to) errors.to = 'Choose where to';
  if (from && to && from.code === to.code)
    errors.to = 'Choose a different airport';

  if (!depart || !isValid(depart)) errors.depart = 'Choose a date';
  else if (isBefore(startOfDay(depart), today))
    errors.depart = 'Date is in the past';

  if (trip === 'round') {
    if (!returnDate || !isValid(returnDate))
      errors.returnDate = 'Choose a date';
    else if (
      depart &&
      isValid(depart) &&
      isBefore(startOfDay(returnDate), startOfDay(depart))
    ) {
      errors.returnDate = 'Must be after departure';
    }
  }
  return errors;
}

function dateFieldProps(error) {
  return {
    textField: { fullWidth: true, error: Boolean(error), helperText: error },
  };
}

export default function SearchForm() {
  const navigate = useNavigate();
  const [trip, setTrip] = useState('round');
  const [cabin, setCabin] = useState('economy');
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [from, setFrom] = useState(DEFAULT_ORIGIN);
  const [to, setTo] = useState(null);
  const [depart, setDepart] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [errors, setErrors] = useState({});

  function clearErrors(...fields) {
    setErrors((current) => {
      const next = { ...current };
      fields.forEach((field) => delete next[field]);
      return next;
    });
  }

  function handleTripChange(nextTrip) {
    setTrip(nextTrip);
    if (nextTrip === 'oneway') {
      setReturnDate(null);
      clearErrors('returnDate');
    }
  }

  function handleSwap() {
    setFrom(to);
    setTo(from);
    clearErrors('from', 'to');
  }

  function handleDepartChange(date) {
    setDepart(date);
    clearErrors('depart');
    if (date && isValid(date) && returnDate && isBefore(returnDate, date))
      setReturnDate(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate({ from, to, depart, returnDate, trip });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const query = buildSearchParams({
      from: from.code,
      to: to.code,
      depart,
      returnDate,
      trip,
      cabin,
      ...passengers,
    });
    navigate(`/search?${query}`);
  }

  const tripIcon = trip === 'round' ? <MdSyncAlt /> : <MdEast />;

  return (
    <div className='container'>
      <form
        role='search'
        aria-label='Search flights'
        noValidate
        onSubmit={handleSubmit}>
        <Paper elevation={3} className='relative px-4 pb-10 pt-3 bg-red-500'>
          <div className='mb-3 flex flex-wrap items-center gap-1 bg'>
            <Dropdown
              label='Trip type'
              icon={tripIcon}
              options={TRIP_TYPES}
              value={trip}
              onChange={handleTripChange}
            />
            <PassengerSelect value={passengers} onChange={setPassengers} />
            <Dropdown
              label='Cabin class'
              options={CABINS}
              value={cabin}
              onChange={setCabin}
            />
          </div>

          <div className='grid gap-3 md:grid-cols-2'>
            <div className='flex flex-col items-start gap-1 sm:flex-row'>
              <AirportInput
                label='Where from?'
                value={from}
                onChange={(airport) => {
                  setFrom(airport);
                  clearErrors('from', 'to');
                }}
                excludeCode={to?.code}
                error={errors.from}
              />
              <IconButton
                aria-label='Swap origin and destination'
                onClick={handleSwap}
                className='self-center sm:mt-1 sm:self-start'>
                <MdSwapHoriz className='rotate-90 sm:rotate-0' />
              </IconButton>
              <AirportInput
                label='Where to?'
                value={to}
                onChange={(airport) => {
                  setTo(airport);
                  clearErrors('to');
                }}
                excludeCode={from?.code}
                error={errors.to}
              />
            </div>

            <div
              className={`grid gap-3 ${trip === 'round' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <DatePicker
                label='Departure'
                value={depart}
                onChange={handleDepartChange}
                disablePast
                format='d MMM yyyy'
                slotProps={dateFieldProps(errors.depart)}
              />
              {trip === 'round' && (
                <DatePicker
                  label='Return'
                  value={returnDate}
                  onChange={(date) => {
                    setReturnDate(date);
                    clearErrors('returnDate');
                  }}
                  disablePast
                  minDate={depart && isValid(depart) ? depart : undefined}
                  format='d MMM yyyy'
                  slotProps={dateFieldProps(errors.returnDate)}
                />
              )}
            </div>
          </div>

          <Button
            type='submit'
            variant='contained'
            startIcon={<MdSearch />}
            className='absolute -bottom-5 left-1/2 -translate-x-1/2 px-6'>
            Search
          </Button>
        </Paper>
      </form>
    </div>
  );
}
