import { useCallback } from 'react';
import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import { MdFlight } from 'react-icons/md';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import useAsync from '../../hooks/useAsync';
import { resolveTripDates } from '../../lib/exploreDates';
import { formatDuration, formatPrice, formatStops } from '../../lib/format';
import { buildSearchParams } from '../../lib/searchParams';
import { getDestinationFlights } from '../../services/flightService';

function FlightRow({ flight, trip }) {
  return (
    <li className='flex items-start gap-3 border-b border-line py-3'>
      <MdFlight className='mt-0.5 shrink-0 rotate-45 text-xl text-accent' />
      <div className='min-w-0 flex-1'>
        <p className='text-sm text-ink'>{flight.airline}</p>
        <p className='text-xs text-ink-muted'>
          {formatStops(flight.stops)} · {formatDuration(flight.duration)} ·{' '}
          {flight.from.code}–{flight.to.code}
        </p>
      </div>
      <div className='shrink-0 text-right'>
        <p className='text-sm font-medium text-ink'>{formatPrice(flight.price, 'code')}</p>
        <p className='text-xs text-ink-muted'>
          {trip === 'round' ? 'Round trip' : 'One way'}
        </p>
      </div>
    </li>
  );
}

// "Flights from …" on the destination page. Needs both airports.
export default function FlightOptions({ from, to }) {
  const { dates, trip, cabin, passengers } = useExploreSearch();

  // A new function (so a new fetch) only when the route or the search changes
  const load = useCallback(
    () => getDestinationFlights(from.code, to.code, { dates, trip, cabin }),
    [from.code, to.code, dates, trip, cabin],
  );
  const { data, status } = useAsync(load);

  const query = buildSearchParams({
    from: from.code,
    to: to.code,
    ...resolveTripDates(dates, trip),
    trip,
    cabin,
    ...passengers,
  });

  return (
    <section aria-labelledby='flights-title' className='py-6'>
      <h2 id='flights-title' className='text-lg font-medium text-ink'>
        Flights from {from.city}
      </h2>
      <p className='text-xs text-ink-muted'>Demo prices, per person</p>

      {status === 'loading' && (
        <div role='status' aria-label='Loading flights' className='space-y-3 py-3'>
          {[1, 2, 3].map((row) => (
            <Skeleton key={row} variant='rounded' height={48} />
          ))}
        </div>
      )}
      {status === 'error' && (
        <p role='alert' className='py-6 text-sm text-ink-muted'>
          We couldn't load flights. Please try again.
        </p>
      )}
      {status === 'success' && (
        <ul>
          {data.map((flight) => (
            <FlightRow key={flight.id} flight={flight} trip={trip} />
          ))}
        </ul>
      )}

      <div className='mt-4 flex justify-center'>
        <Button component={Link} to={`/search?${query}`} variant='outlined'>
          View flights
        </Button>
      </div>
    </section>
  );
}
