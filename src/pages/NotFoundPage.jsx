import { Link } from 'react-router';

const NotFoundPage = () => {
  return (
    <div className='p-8 text-2xl'>
      <h2 className='text-4xl mb-4'>Page not found or coming soon......</h2>
      <Link to='/search' className='underline'>
        Go Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
