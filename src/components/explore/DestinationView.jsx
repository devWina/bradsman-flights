import { Link, useParams } from 'react-router';
import { IconButton } from '@mui/material';

export default function DestinationView() {
  const { code } = useParams();

  return (
    <div className='py-4'>
      <Link to='/explore' className='text-accent'>
        <IconButton className='flex items-center rounded-full h-[35px]'>
          ←
        </IconButton>
      </Link>
      <h2 className='mt-4 text-2xl'>Destination:{code}</h2>
      <p className='text-ink-muted'>
        Header and "Flights from ..." come in S1 and S2
      </p>
    </div>
  );
}
