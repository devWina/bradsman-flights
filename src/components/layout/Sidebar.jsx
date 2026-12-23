import { useEffect, useRef } from 'react';
import {
  MdTravelExplore,
  MdFlight,
  MdHotel,
  MdHouse,
  MdAutoAwesome,
  MdTimeline,
  MdLanguage,
  MdOutlineLocalAtm,
  MdOutlineEditLocationAlt,
  MdOutlineSettings,
  MdOutlineFeedback,
  MdHelpOutline,
} from 'react-icons/md';
import SidebarItem from './SidebarItem';

function Sidebar({ isOpen, onClose }) {
  const ref = useRef(null); // points at the <aside>

  // Close when clicking anywhere outside the sidebar (only while it's open)
  useEffect(() => {
    if (!isOpen) return;

    function handleClick(e) {
      const insideSidebar = ref.current && ref.current.contains(e.target);
      // The hamburger toggles the sidebar itself, so ignore clicks on it.
      // Without this, mousedown would close it and the click would reopen it.
      const onToggle = e.target.closest('[data-sidebar-toggle]');

      if (!insideSidebar && !onToggle) onClose();
    }

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen, onClose]);

  return (
    <aside
      ref={ref}
      className={`fixed bottom-0 left-0 top-16 z-40 w-72 max-w-[85vw] bg-surface shadow-xl transition-[transform,visibility] duration-300 ease-in-out ${
        isOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
      }`}>
      <nav className='flex h-full flex-col overflow-y-auto overscroll-contain [scrollbar-color:var(--color-line-strong)_var(--color-surface)]'>
        <ul className='flex-1 py-2'>
          {/* Links: have a `to`, close the sidebar after navigating */}
          <SidebarItem
            icon={<MdTravelExplore size={25} />}
            text='Explore'
            to='/explore'
            onClick={onClose}
          />
          <SidebarItem
            icon={<MdFlight className='rotate-45' size={25} />}
            text='Flights'
            to='/'
            onClick={onClose}
          />
          <SidebarItem
            icon={<MdHotel size={25} />}
            text='Hotels'
            to='/hotel'
            onClick={onClose}
          />
          <SidebarItem
            icon={<MdHouse size={25} />}
            text='Holiday rentals'
            to='/rentals'
            onClick={onClose}
          />

          <li>
            <hr className='my-2 border-line' />
          </li>

          <SidebarItem
            icon={<MdAutoAwesome size={25} />}
            text='Flight deals'
          />
          <SidebarItem
            icon={<MdTimeline size={25} />}
            text='Tracked flight prices'
            to='/tracked'
            onClick={onClose}
          />

          {/* Actions: no `to` yet, so they render as buttons */}
          <SidebarItem icon={<MdLanguage size={25} />} text='Change language' />
          <SidebarItem
            icon={<MdOutlineLocalAtm size={25} />}
            text='Change currency'
          />
          <SidebarItem
            icon={<MdOutlineEditLocationAlt size={25} />}
            text='Change location'
          />

          <li>
            <hr className='my-2 border-line' />
          </li>

          <SidebarItem
            icon={<MdOutlineSettings size={25} />}
            text='Flight settings'
          />
          <SidebarItem
            icon={<MdOutlineFeedback size={25} />}
            text='Feedback'
            alert
          />
          <SidebarItem icon={<MdHelpOutline size={25} />} text='Help' />
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
