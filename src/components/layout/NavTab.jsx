import { NavLink } from 'react-router'

const NavTab = ({ to, end=false, icon, label}) => {
  return (
     <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
          isActive
            ? 'border-transparent bg-accent-bg text-accent'
            : 'border-line-strong text-ink hover:bg-surface-hover'
        }`
      }
    >
      <span className='text-xl'>{icon}</span>
      {label}
    </NavLink>
    // <button
    //   className={`nav-tab flex gap-4 items-center rounded-full p-4 ${active ? 'active' : ''}`}>
    //   <span className='text-3xl'>{icon}</span>
    //   <span className='text-2xl'>{label}</span>
    // </button>
  );
};

export default NavTab;

