import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import { blogPosts } from '../data/content';
import styles from './Blog.module.css';

export default function Blog() {
  return (
    <>
      <SEO
        title="Health Blog"
        description="Expert health articles, wellness tips, and insights on AI-powered healthcare from MediSlot AI medical professionals."
      />

      <PageHero
        title="Health Blog"
        subtitle="Expert insights for a healthier life"
        background="https://picsum.photos/seed/blog-hero/1920/400"
      />

      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Latest Articles" subtitle="Evidence-based health content from our medical team" />
          </ScrollReveal>
          <div className={styles.grid}>
            {blogPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 100}>
                <article className={styles.card}>
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <div className={styles.body}>
                    <div className={styles.meta}>
                      <span className={styles.category}>{post.category}</span>
                      <span className={styles.date}>{post.date}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className={styles.footer}>
                      <span className={styles.readTime}>
                        <Clock size={14} aria-hidden="true" /> {post.readTime}
                      </span>
                      <Link to="#" className={styles.readMore}>
                        Read More <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
