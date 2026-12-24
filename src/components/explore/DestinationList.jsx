import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import { DEFAULT_FILTERS } from '../../lib/exploreFilters';
import DestinationCard from './DestinationCard';

const MAX_CARDS = 18;
const LIST = 'space-y-3';

export default function DestinationList() {
  const { from, status, visibleDestinations, setFilters } = useExploreSearch();

  if (status === 'loading') {
    return (
      <div className={`${LIST} py-4`} role='status' aria-label='Loading destinations'>
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} variant='rounded' height={144} />
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <p role='alert' className='py-10 text-center text-sm text-ink-muted'>
        We couldn't load destinations. Please try again.
      </p>
    );
  }

  if (visibleDestinations.length === 0) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center'>
        <h2 className='text-xl'>No destinations match your filters</h2>
        <Button onClick={() => setFilters(DEFAULT_FILTERS)}>Clear filters</Button>
      </div>
    );
  }

  return (
    <section aria-labelledby='destinations-title' className='py-4'>
      <h2 id='destinations-title' className='font-medium text-ink'>
        Popular from {from.city}
      </h2>
      <p className='mb-3 text-xs text-ink-muted'>Demo prices, per person</p>
      <ul className={LIST}>
        {visibleDestinations.slice(0, MAX_CARDS).map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </ul>
    </section>
  );
}
