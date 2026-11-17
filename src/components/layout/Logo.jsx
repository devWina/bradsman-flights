import{ Link } from 'react-router'

const Logo = () => {
  return (
    <Link to='/' className='flex items-center gap-2 px-2'>
        <img
          src={`${process.env.PUBLIC_URL}/tail-plane-favicon.svg`}
          alt='Bradsman Flights'
          className='w-8 h-8'
        />
      <span className='text-[22px] font-medium text-ink'>Bradsman</span>
    </Link>
  );
};

export default Logo;
