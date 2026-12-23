import { MdMenu, MdLightMode } from 'react-icons/md';
import IconButton from '../ui/IconButton';
import NavTabs from './NavTabs';
import Logo from './Logo';
import { NavLink } from 'react-router'; //dont forget to remove this after you're don with the study file

function Navbar({ isOpen, onMenuClick }) {
  return (
    <header className='sticky top-0 z-50 grid h-16 grid-cols-[auto_1fr_auto] items-center gap-x-6 border-b border-line bg-surface px-2 md:px-4'>
      <div className='flex shrink-0 items-center'>
        <IconButton
          onClick={onMenuClick}
          data-sidebar-toggle
          aria-expanded={isOpen}
          label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}>
          <MdMenu />
        </IconButton>
        <Logo />
      </div>

      {/* <div> */}
      <NavTabs />
      {/* </div> */}

      <div className='col-start-3 flex items-center gap-2'>
        <IconButton label='change theme'>
          <NavLink to='/study'>
            <MdLightMode />
          </NavLink>
        </IconButton>
      </div>
    </header>
  );
}

export default Navbar;
