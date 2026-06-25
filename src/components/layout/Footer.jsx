import { Link } from 'react-router-dom';
import { Activity, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteConfig, socialLinks, navLinks } from '../../data/content';
import NewsletterForm from '../ui/NewsletterForm';
import styles from './Footer.module.css';

/** Social icon mapping for footer links */
const SocialIcon = ({ name }) => {
  const icons = {
    facebook: 'f',
    twitter: '𝕏',
    linkedin: 'in',
    instagram: '◎',
    youtube: '▶',
  };
  return <span aria-hidden="true">{icons[name] || '•'}</span>;
};

/**
 * Site footer with navigation, contact info, newsletter, and social links.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Main footer grid */}
      <div className={`container ${styles.grid}`}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo}>
            <Activity className={styles.logoIcon} aria-hidden="true" />
            <span>
              MediSlot <span className={styles.accent}>AI</span>
            </span>
          </Link>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <p className={styles.desc}>{siteConfig.description}</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList} role="list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal links */}
        <div>
          <h3 className={styles.colTitle}>Legal</h3>
          <ul className={styles.linkList} role="list">
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms & Conditions</Link>
            </li>
            <li>
              <Link to="/contact#careers">Careers</Link>
            </li>
            <li>
              <Link to="/contact#faq">FAQ</Link>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className={styles.colTitle}>Contact Us</h3>
          <ul className={styles.contactList} role="list">
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}>{siteConfig.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <Clock size={16} aria-hidden="true" />
              <span>{siteConfig.hours}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className={styles.newsletterCol}>
          <h3 className={styles.colTitle}>Health Newsletter</h3>
          <p className={styles.newsletterDesc}>
            Get wellness tips, appointment reminders, and AI scheduling updates.
          </p>
          <NewsletterForm compact />
        </div>
      </div>

      {/* Bottom bar with social links */}
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className={styles.socialLinks} role="list" aria-label="Social media links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${social.name}`}
                className={styles.socialLink}
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
