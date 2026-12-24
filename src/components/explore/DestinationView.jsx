import { Link, useParams } from 'react-router';
import Button from '@mui/material/Button';
import { MdArrowBack } from 'react-icons/md';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import { resolveTripDates } from '../../lib/exploreDates';
import { formatDateRange } from '../../lib/format';
import { findAirport } from '../../services/flightService';
import AirportInput from '../search/AirportInput';
import DestinationArt from './DestinationArt';
import FlightOptions from './FlightOptions';

function DestinationHeader({ destination }) {
  const { dates, trip } = useExploreSearch();
  const { depart, returnDate } = resolveTripDates(dates, trip);

  return (
    // -mx-7 cancels the panel's side padding, so the header reaches its edges
    <header className='relative -mx-7 shrink-0'>
      <DestinationArt code={destination.code} className='h-48' />
      <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent' />
      <Link
        to='/explore'
        aria-label='Back to all destinations'
        className='absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-xl text-ink transition-colors hover:bg-surface-hover'>
        <MdArrowBack />
      </Link>
      <div className='absolute inset-x-7 bottom-4 flex items-end justify-between gap-3 text-white'>
        <div className='min-w-0'>
          <h1 className='text-2xl font-medium'>{destination.city}</h1>
          <p className='text-sm'>{destination.country}</p>
        </div>
        <p className='shrink-0 text-sm'>{formatDateRange(depart, returnDate)}</p>
      </div>
    </header>
  );
}

export default function DestinationView() {
  const { code } = useParams();
  const { from, setFrom } = useExploreSearch();
  const destination = findAirport(code.toUpperCase());

  if (!destination) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center'>
        <h1 className='text-xl'>We couldn't find that destination</h1>
        <Button component={Link} to='/explore'>
          See all destinations
        </Button>
      </div>
    );
  }

  const canShowFlights = from && from.code !== destination.code;

  return (
    <>
      <DestinationHeader destination={destination} />
      {canShowFlights ? (
        <FlightOptions from={from} to={destination} />
      ) : (
        // Opened from a shared link with no departure city, or it's the same city
        <section className='space-y-4 py-6'>
          <h2 className='text-lg font-medium text-ink'>
            {from
              ? `You're already flying from ${from.city}`
              : 'Where are you flying from?'}
          </h2>
          <AirportInput
            label='Where from?'
            value={from}
            onChange={setFrom}
            excludeCode={destination.code}
          />
        </section>
      )}
    </>
  );
}
