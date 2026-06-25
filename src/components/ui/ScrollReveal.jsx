import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './ScrollReveal.module.css';

/**
 * Wrapper component that triggers fade-in animation when scrolled into view.
 */
export default function ScrollReveal({ children, className = '', delay = 0 }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'visible' : ''} ${styles.reveal} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
