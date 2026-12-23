import { Link } from 'react-router';
import Skeleton from '@mui/material/Skeleton';
import useAsync from '../../hooks/useAsync';
import { getPopularDestinations } from '../../services/flightService';
import { buildSearchParams } from '../../lib/searchParams';
import { formatPrice } from '../../lib/format';

const loadDestinations = () => getPopularDestinations();

const CARD_COLOURS = [
  'from-sky-900 to-slate-800',
  'from-rose-900 to-slate-800',
  'from-indigo-900 to-slate-800',
  'from-teal-900 to-slate-800',
  'from-violet-900 to-slate-800',
  'from-emerald-900 to-slate-800',
  'from-amber-900 to-slate-800',
];

function DestinationCard({ destination, colour }) {
  const query = buildSearchParams({
    from: destination.from.code,
    to: destination.to.code,
    depart: destination.depart,
    returnDate: destination.returnDate,
  });

  return (
    <li>
      <Link
        to={`/search?${query}`}
        className={`flex h-28 flex-col justify-end rounded-lg bg-gradient-to-br p-3 transition-transform hover:-translate-y-0.5 ${colour}`}>
        <span className='text-sm font-medium text-white'>{destination.to.city}</span>
        <span className='text-xs text-slate-200'>from {formatPrice(destination.price)}</span>
      </Link>
    </li>
  );
}

export default function PopularDestinations() {
  const { data, status } = useAsync(loadDestinations);

  return (
    <section aria-labelledby='popular-title' className='container mt-12'>
      <h2 id='popular-title' className='text-lg font-medium text-ink'>
        Popular flight destinations from Lagos
      </h2>

      {status === 'error' ? (
        <p role='alert' className='mt-4 text-sm text-ink-muted'>
          We couldn't load destinations. Please try again.
        </p>
      ) : (
        <ul
          className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7'
          aria-busy={status === 'loading'}>
          {status === 'loading'
            ? CARD_COLOURS.map((colour) => (
                <li key={colour}>
                  <Skeleton variant='rounded' height={112} />
                </li>
              ))
            : data.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  colour={CARD_COLOURS[index % CARD_COLOURS.length]}
                />
              ))}
        </ul>
      )}
    </section>
  );
}
