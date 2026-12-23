import { useCallback, useState } from 'react';
import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Skeleton from '@mui/material/Skeleton';
import { MdChevronRight, MdFlight } from 'react-icons/md';
import useAsync from '../../hooks/useAsync';
import { departureCities, getCheapFlights } from '../../services/flightService';
import { buildSearchParams } from '../../lib/searchParams';
import { formatDateRange, formatPrice, formatStops } from '../../lib/format';

function DealCard({ deal }) {
  const query = buildSearchParams({
    from: deal.from.code,
    to: deal.to.code,
    depart: deal.depart,
    returnDate: deal.returnDate,
  });

  return (
    <li>
      <Link
        to={`/search?${query}`}
        className='block h-full rounded-lg border border-line-strong p-4 transition-colors hover:bg-surface-hover'>
        <h3 className='text-sm font-medium text-ink'>
          {deal.from.city} → {deal.to.city}
        </h3>
        <p className='mt-1 flex items-center gap-2 text-xs text-ink-muted'>
          <MdFlight className='rotate-45 text-accent' />
          {formatDateRange(deal.depart, deal.returnDate)} · {formatStops(deal.stops)}
        </p>
        <p className='mt-3 flex items-center justify-end text-sm font-medium text-ink'>
          from {formatPrice(deal.price)}
          <MdChevronRight className='text-lg' />
        </p>
      </Link>
    </li>
  );
}

export default function CheapFlights() {
  const [originCode, setOriginCode] = useState(departureCities[0].code);
  const loadDeals = useCallback(() => getCheapFlights(originCode), [originCode]);
  const { data, status } = useAsync(loadDeals);

  return (
    <section aria-labelledby='deals-title' className='container mt-14'>
      <h2 id='deals-title' className='text-lg font-medium text-ink'>
        Find cheap flights from Nigeria to anywhere
      </h2>

      <div role='group' aria-label='Departure city' className='mt-3 flex flex-wrap gap-2'>
        {departureCities.map((city) => {
          const isSelected = city.code === originCode;
          return (
            <Chip
              key={city.code}
              label={city.city}
              clickable
              aria-pressed={isSelected}
              color={isSelected ? 'primary' : 'default'}
              variant={isSelected ? 'filled' : 'outlined'}
              onClick={() => setOriginCode(city.code)}
            />
          );
        })}
      </div>

      {status === 'error' ? (
        <p role='alert' className='mt-4 text-sm text-ink-muted'>
          We couldn't load flight deals. Please try again.
        </p>
      ) : (
        <ul className='mt-4 grid gap-3 md:grid-cols-3' aria-busy={status === 'loading'}>
          {status === 'loading'
            ? [0, 1, 2].map((item) => (
                <li key={item}>
                  <Skeleton variant='rounded' height={112} />
                </li>
              ))
            : data.map((deal) => <DealCard key={deal.id} deal={deal} />)}
        </ul>
      )}

      <div className='mt-4 flex justify-center'>
        <Button component={Link} to='/explore' variant='outlined'>
          Explore destinations
        </Button>
      </div>
    </section>
  );
}
