import { MdTravelExplore, MdFlight, MdHotel, MdHouse } from 'react-icons/md';
import NavTab from './NavTab';

const NavTabs = () => {
  return (
    <nav aria-label='Main' className='hidden items-center gap-2 md:flex'>
      <NavTab to='/explore' icon={<MdTravelExplore />} label='Explore' />
      <NavTab
        to='/'
        end
        icon={<MdFlight className='rotate-45' />}
        label='Flights'
        
      />
      <NavTab to='/search' icon={<MdHotel />} label='Hotels' />
      <NavTab to='/explore' icon={<MdHouse />} label='Holiday rentals' />
    </nav>
  );
};

export default NavTabs;
