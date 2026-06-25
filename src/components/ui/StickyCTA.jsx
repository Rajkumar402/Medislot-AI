import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import styles from './StickyCTA.module.css';

/**
 * Persistent floating call-to-action button for appointment booking.
 */
export default function StickyCTA() {
  return (
    <Link to="/book" className={styles.cta} aria-label="Book an appointment">
      <Calendar size={20} aria-hidden="true" />
      <span className={styles.text}>Book Now</span>
    </Link>
  );
}
