import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import styles from './StatsCounter.module.css';

/**
 * Single animated statistic with counter effect.
 */
function StatItem({ value, suffix = '', label }) {
  const { count, ref } = useAnimatedCounter(value);
  const display = value % 1 !== 0 ? count.toFixed(1) : count.toLocaleString();

  return (
    <div className={styles.stat} ref={ref}>
      <span className={styles.number}>
        {display}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

/**
 * Grid of animated statistics counters triggered on scroll.
 */
export default function StatsCounter({ stats, light = false }) {
  return (
    <div className={`${styles.grid} ${light ? styles.light : ''}`} role="list">
      {stats.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  );
}
