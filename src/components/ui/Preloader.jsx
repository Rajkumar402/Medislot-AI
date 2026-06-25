import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import styles from './Preloader.module.css';

/**
 * Full-screen loading animation displayed on initial page load.
 */
export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setIsLoading(false), 500);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`${styles.preloader} ${fadeOut ? styles.fadeOut : ''}`}
      role="status"
      aria-label="Loading MediSlot AI"
    >
      <div className={styles.content}>
        <div className={styles.iconWrap}>
          <Activity className={styles.icon} aria-hidden="true" />
          <div className={styles.pulse} aria-hidden="true" />
        </div>
        <h2 className={styles.brand}>MediSlot AI</h2>
        <p className={styles.tagline}>Slot Analysis, AI/ML Filling Canceled Slots</p>
        <div className={styles.progressBar} aria-hidden="true">
          <div className={styles.progressFill} />
        </div>
      </div>
    </div>
  );
}
