import { Shield, Award, Users, Building2 } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import StatsCounter from '../components/ui/StatsCounter';
import { aboutContent, hospitalStats, whyChooseUs } from '../data/content';
import styles from './About.module.css';

const highlightIcons = [Award, Building2, Shield, Users];

export default function About() {
  return (
    <>
      <SEO
        title="About Our Hospital"
        description="Learn about MediSlot AI Hospital — JCI accredited healthcare with AI-powered appointment scheduling and 200,000+ patients served annually."
      />

      <PageHero
        title="About Our Hospital"
        subtitle="Pioneering intelligent healthcare since 2018"
        background="https://picsum.photos/seed/about-hero/1920/400"
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container">
          <div className={styles.storyGrid}>
            <ScrollReveal>
              <SectionHeader title={aboutContent.title} subtitle={aboutContent.subtitle} align="left" />
              {aboutContent.paragraphs.map((p, i) => (
                <p key={i} className={styles.paragraph}>
                  {p}
                </p>
              ))}
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <img
                src={aboutContent.image}
                alt="MediSlot AI hospital interior with modern medical equipment"
                className={styles.image}
                loading="lazy"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section sectionAlt" aria-labelledby="highlights-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Our Commitment" subtitle="Excellence in every aspect of patient care" />
          </ScrollReveal>
          <div className={styles.highlights}>
            {aboutContent.highlights.map((item, i) => {
              const Icon = highlightIcons[i];
              return (
                <ScrollReveal key={item.title} delay={i * 100}>
                  <article className={styles.highlightCard}>
                    <Icon size={28} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`section ${styles.statsSection}`} aria-label="Hospital statistics">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              title="Hospital Statistics"
              subtitle="Numbers that reflect our dedication to patient care"
              light
            />
          </ScrollReveal>
          <StatsCounter stats={hospitalStats} light />
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Why Choose Us" subtitle="What sets MediSlot AI apart from traditional hospitals" />
          </ScrollReveal>
          <div className={styles.whyGrid}>
            {whyChooseUs.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 80}>
                <article className={styles.whyCard}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
