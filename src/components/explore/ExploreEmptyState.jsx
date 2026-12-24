export default function ExploreEmptyState({ onGetStarted }) {
  return (
    // flex-1 fills the space between the filters and the footer,
    // so justify-center has room to centre the content vertically
    <div className='flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center'>
      <h2 className='text-xl'>Where are you flying from?</h2>
      <button
        type='button'
        onClick={onGetStarted}
        className='rounded px-3 py-1 text-accent transition-colors hover:bg-surface-hover'>
        Get started
      </button>
      <img src='/airport-illustration.svg' alt='' className='mt-4 w-48' />
    </div>
  );
}
