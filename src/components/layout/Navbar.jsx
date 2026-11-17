import { MdMenu, MdLightMode } from 'react-icons/md';
import IconButton from '../ui/IconButton';
import NavTabs from './NavTabs';
import Logo from './Logo';

const Navbar = () => {
  return (
    <header className='sticky top-0 z-50 grid h-16 grid-cols-[auto_1fr_auto] items-center gap-x-6 border-b border-line bg-surface px-2 md:px-4'>
      {/* <aside
        className='fixed z-50 flex flex-col bg-white shadow-xl transition-[width,transform] duration-300 inset-y-0 left-0 w-[260px] rounded-r-2xl border-r border-slate-200'
        // isMobileOpen ? 'translate-x-0' : '-translate-x-full',
        // 'lg:translate-x-0 lg:inset-y-4 lg:left-4 lg:rounded-2xl lg:border lg:shadow-sm',
        // collapsed ? 'lg:w-[68px]' : 'lg:w-[228px]',
      >
        hey
      </aside> */}
      <div className='flex shrink-0 items-center'>
        <IconButton
          // onClick={() => setIsMobileSidebarOpen(true)}
          label='Open navigation menu'>
          <MdMenu />
        </IconButton>
        <Logo />
      </div>

      {/* <div> */}
      <NavTabs />
      {/* </div> */}

      <div className='col-start-3 flex items-center gap-2'>
        <IconButton label='change theme'>
          <p>hey </p>
          <MdLightMode />
        </IconButton>
      </div>
    </header>
  );
};

export default Navbar;
