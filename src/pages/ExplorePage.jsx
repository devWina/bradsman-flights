import { ExploreSearchProvider } from '../context/ExploreSearchContext';
import { Outlet } from 'react-router';
import Footer from '../components/layout/Footer';
import { useExploreSearch } from '../context/ExploreSearchContext';

function ExplorePage() {
  return (
    <ExploreSearchProvider>
      <div className='flex h-[calc(100vh-4rem)]'>
        <section className='flex w-full flex-col overflow-y-auto overscroll-contain lg:w-[30%] px-7'>
          <Outlet />

          {/* Placeholder: the real filters (Stops, Price, Airlines, Duration) come later */}
          <div className='border-y border-line py-3 text-sm text-ink-muted'>
            {/* <Outlet /> */}
          </div>

          {/* mt-auto pushes the footer to the bottom of the panel when the
            content is short; when it's long, it sits after the content */}
          <div className='mt-auto'>
            <Footer />
          </div>
        </section>
        <section className=' hidden flex-1 p-4 lg:block'>
          <div className='h-full rounded-2xl bg-surface-hover hidden lg:block'>
            Map goes here
          </div>
        </section>
      </div>
    </ExploreSearchProvider>
  );
}

export default ExplorePage;
