import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Preloader from '../ui/Preloader';
import BackToTop from '../ui/BackToTop';
import StickyCTA from '../ui/StickyCTA';
import CustomCursor from '../ui/CustomCursor';

/**
 * Main layout wrapper — provides consistent shell across all pages.
 */
export default function Layout() {
  const { pathname } = useLocation();

  /* Scroll to top on route change */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <StickyCTA />
    </>
  );
}
