import { Link } from 'react-router';
import { MdFlight } from 'react-icons/md';
import {
  formatDateRange,
  formatDuration,
  formatPrice,
  formatStops,
} from '../../lib/format';
import DestinationArt from './DestinationArt';

export default function DestinationCard({ destination }) {
  const { to, depart, returnDate, price, stops, duration } = destination;

  return (
    <li>
      <Link
        to={`/explore/${to.code}`}
        className='flex h-36 overflow-hidden rounded-lg border border-line-strong transition-colors hover:bg-surface-hover'>
        <DestinationArt code={to.code} className='w-1/3 shrink-0' />

        {/* justify-between pushes the city to the top and the price to the bottom */}
        <div className='flex min-w-0 flex-1 flex-col justify-between p-4'>
          <div>
            <h3 className='truncate text-lg font-medium leading-tight text-ink'>
              {to.city}
            </h3>
            <p className='text-sm text-ink'>{formatDateRange(depart, returnDate)}</p>
          </div>

          <div className='text-right'>
            <p className='flex items-center justify-end gap-2 font-medium text-ink'>
              <MdFlight className='shrink-0 rotate-45 text-lg' />
              {formatPrice(price, 'code')}
            </p>
            <p className='text-sm text-ink-muted'>
              {formatStops(stops)} · {formatDuration(duration)}
            </p>
          </div>
        </div>
      </Link>
    </li>
  );
}
