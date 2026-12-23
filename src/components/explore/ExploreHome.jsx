import { Link } from 'react-router';
import ExploreSearchForm from './ExploreSearchForm';

export default function ExploreHome() {
  return (
    <>
      <ExploreSearchForm />
      <div className='border-y border-line py-3 text-sm text-ink-muted'>
        Filters coming soon
      </div>

      <ul className='space-y-2 py-4'>
        <li>
          <Link to='/explore/LHR' className='text-accent'>
            London (LHR)
          </Link>
        </li>
        <li>
          <Link to='/explore/DXB' className='text-accent'>
            Dubai (DXB)
          </Link>
        </li>
        <li>
          <Link to='/explore/XYZ' className='text-accent'>
            YIKES (XYZ)
          </Link>
        </li>
      </ul>
    </>
  );
}
