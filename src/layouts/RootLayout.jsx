import { useState } from 'react';
import { Outlet, ScrollRestoration, useMatch } from 'react-router';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';

const RootLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Explore renders its own footer inside its left panel, so hide this one there.
  // '/explore/*' also covers the destination pages that will live under /explore.
  const isExplore = useMatch('/explore/*');

  return (
    <>
      <Navbar isOpen={isOpen} onMenuClick={() => setIsOpen((open) => !open)} />
      <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <main>
        <Outlet />
      </main>
      {!isExplore && <Footer />}
      <ScrollRestoration />
    </>
  );
};

export default RootLayout;
