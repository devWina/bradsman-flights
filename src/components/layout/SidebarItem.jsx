import { NavLink } from 'react-router';

const base =
  'relative flex w-full cursor-pointer gap-5 rounded-r-full py-4 pl-7 text-left font-medium hover:bg-surface-hover';

function SidebarItem({ icon, text, to, onClick, alert }) {
  const content = (
    <>
      {icon}
      <span>{text}</span>
      {alert && (
        <span className='absolute right-5 top-6 h-2 w-2 rounded bg-accent' />
      )}
    </>
  );

  return (
    <li>
      {to ? (
        <NavLink
          to={to}
          end={to === '/'}
          onClick={onClick}
          className={({ isActive }) =>
            `${base} ${isActive ? 'bg-accent-bg text-accent' : 'text-ink'}`
          }>
          {content}
        </NavLink>
      ) : (
        <button type='button' onClick={onClick} className={`${base} text-ink`}>
          {content}
        </button>
      )}
    </li>
  );
}

export default SidebarItem;
