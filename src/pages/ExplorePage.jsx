import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ExploreSearchProvider } from '../context/ExploreSearchContext';
import Footer from '../components/layout/Footer';

function ExplorePage() {
  const { pathname } = useLocation();
  const panelRef = useRef(null);

  // The panel stays on the page between views, so it would keep its old
  // scroll position. Start each view at the top.
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <ExploreSearchProvider>
      <div className='flex h-[calc(100vh-4rem)]'>
        <section
          ref={panelRef}
          className='flex w-full flex-col overflow-y-auto overscroll-contain px-7 lg:w-[30%]'>
          {/* ExploreHome or DestinationView, depending on the URL */}
          <Outlet />

          {/* mt-auto pushes the footer to the bottom of the panel when the
            content is short; when it's long, it sits after the content */}
          <div className='mt-auto'>
            <Footer />
          </div>
        </section>
        <section className='hidden flex-1 p-4 lg:block'>
          <div className='h-full rounded-2xl bg-surface-hover'>
            Map goes here
          </div>
        </section>
      </div>
    </ExploreSearchProvider>
  );
}

export default ExplorePage;
