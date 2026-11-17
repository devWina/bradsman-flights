import FormOptionButton from '../components/ui/FormOptionButton';

const HomePage = () => {
  return (
    <>
      <section className='hero'>
        <img
          className='hero-image'
          src={`${process.env.PUBLIC_URL}/hero-illustration.svg`}
          alt=''
        />
      </section>
      <div className='hero-title'>
        <h2>Flights</h2>
      </div>
      <SearchForm />
    </>
  );
};

function SearchForm() {
  return (
    <form
      role='search'
      className='page-container p-6 bg-line rounded-lg shadow-lg'>
      <div className='bg-purple-200'>
        <FormOptionButton></FormOptionButton>
      </div>
    </form>
  );
}

export default HomePage;
