const IconButton = ({ label, onClick, children, ...rest }) => {
  return (
    <button
      type='button'
      aria-label={label}
      onClick={onClick}
      {...rest}
      className='flex h-12 w-12 items-center justify-center rounded-full text-2xl text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink'>
      {children}
    </button>
  );
};

export default IconButton;
