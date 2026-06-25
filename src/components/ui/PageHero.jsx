import { Link } from 'react-router-dom';
import styles from './PageHero.module.css';

/**
 * Inner page hero banner with breadcrumb-style context.
 */
export default function PageHero({ title, subtitle, background = 'https://picsum.photos/seed/pagehero/1920/400' }) {
  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${background})` }}
      aria-labelledby="page-hero-title"
    >
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 id="page-hero-title" className={styles.title}>
          {title}
        </h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}
