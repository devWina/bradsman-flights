import CheapFlights from '../components/home/CheapFlights';
import Faq from '../components/home/Faq';
import Hero from '../components/home/Hero';
import PopularDestinations from '../components/home/PopularDestinations';
import UsefulTools from '../components/home/UsefulTools';
import SearchForm from '../components/search/SearchForm';

const HomePage = () => {
  return (
    <>
      <Hero />
      <SearchForm />
      <CheapFlights />
      <UsefulTools />
      <PopularDestinations />
      <Faq />
    </>
  );
};

export default HomePage;
