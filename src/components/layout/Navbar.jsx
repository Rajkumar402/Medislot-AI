import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Activity, Phone, LogIn, LogOut, User } from 'lucide-react';
import { navLinks, siteConfig } from '../../data/content';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  /* Hide auth-only links from public nav when logged out */
  const visibleLinks = navLinks.filter((link) => {
    if (link.path === '/dashboard' && !isAuthenticated) return false;
    return true;
  });

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <nav className={`container ${styles.nav}`} aria-label="Main navigation">
        <Link to="/" className={styles.logo} aria-label={`${siteConfig.name} home`}>
          <Activity className={styles.logoIcon} aria-hidden="true" />
          <span className={styles.logoText}>
            MediSlot <span className={styles.logoAccent}>AI</span>
          </span>
        </Link>

        <ul className={styles.links} role="list">
          {visibleLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`${styles.link} ${location.pathname === link.path ? styles.active : ''}`}
                aria-current={location.pathname === link.path ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className={styles.phone}>
            <Phone size={16} aria-hidden="true" />
            <span className={styles.phoneText}>{siteConfig.phone}</span>
          </a>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={styles.userBadge} title={user?.email}>
                <User size={16} aria-hidden="true" />
                <span>{user?.fullName?.split(' ')[0]}</span>
              </Link>
              <button onClick={handleLogout} className={`btn btnOutline ${styles.authBtn}`}>
                <LogOut size={16} aria-hidden="true" /> Logout
              </button>
              <Link to="/book" className={`btn btnPrimary ${styles.bookBtn}`}>
                Book Now
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className={`btn btnOutline ${styles.authBtn}`}>
                <LogIn size={16} aria-hidden="true" /> Login
              </Link>
              <Link to="/register" className={`btn btnPrimary ${styles.bookBtn}`}>
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileOpen : ''}`}
        aria-hidden={!isOpen}
      >
        <ul className={styles.mobileLinks} role="list">
          {visibleLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`${styles.mobileLink} ${location.pathname === link.path ? styles.active : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/dashboard" className={styles.mobileLink}>
                  My Dashboard
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className={`btn btnOutline ${styles.mobileBookBtn}`}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className={styles.mobileLink}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className={`btn btnPrimary ${styles.mobileBookBtn}`}>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
}
