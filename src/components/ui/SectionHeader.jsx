import styles from './SectionHeader.module.css';

/**
 * Reusable section heading with optional subtitle and alignment.
 */
export default function SectionHeader({ title, subtitle, align = 'center', light = false }) {
  return (
    <header className={`${styles.header} ${styles[align]} ${light ? styles.light : ''}`}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <span className={styles.divider} aria-hidden="true" />
    </header>
  );
}
