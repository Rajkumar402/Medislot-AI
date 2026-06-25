import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Brain,
  Zap,
  Shield,
  RefreshCw,
  Clock,
  CreditCard,
  Lock,
  Globe,
} from 'lucide-react';
import SEO from '../components/ui/SEO';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import StatsCounter from '../components/ui/StatsCounter';
import TestimonialCarousel from '../components/ui/TestimonialCarousel';
import FAQAccordion from '../components/ui/FAQAccordion';
import NewsletterForm from '../components/ui/NewsletterForm';
import {
  heroContent,
  aboutContent,
  services,
  howItWorks,
  whyChooseUs,
  testimonials,
  faqItems,
  aiFeatures,
} from '../data/content';
import styles from './Home.module.css';

/** Icon mapping for dynamic rendering */
const iconMap = {
  calendar: Calendar,
  brain: Brain,
  zap: Zap,
  refresh: RefreshCw,
  shield: Shield,
  clock: Clock,
  'credit-card': CreditCard,
  lock: Lock,
  globe: Globe,
  trending: Zap,
  list: Calendar,
};

export default function Home() {
  return (
    <>
      <SEO
        title="AI Hospital Appointment Booking"
        description="Book doctor appointments with AI-powered slot analysis and automatic canceled slot filling. Real-time availability and intelligent waitlist management."
      />

      {/* Hero Section */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <ScrollReveal>
            <span className={styles.badge}>AI-Powered Healthcare Scheduling</span>
            <h1 id="hero-title">{heroContent.title}</h1>
            <p className={styles.heroSubtitle}>{heroContent.subtitle}</p>
            <div className={styles.heroActions}>
              <Link to="/book" className="btn btnPrimary">
                {heroContent.ctaPrimary} <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/book#ai-features" className="btn btnOutline">
                {heroContent.ctaSecondary}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Hero stats */}
      <section className={styles.heroStats} aria-label="Hospital statistics">
        <div className="container">
          <StatsCounter stats={heroContent.stats} />
        </div>
      </section>

      {/* About Hospital snippet */}
      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className={styles.aboutGrid}>
            <ScrollReveal>
              <SectionHeader title={aboutContent.title} subtitle={aboutContent.subtitle} align="left" />
              {aboutContent.paragraphs.slice(0, 2).map((p, i) => (
                <p key={i} className={styles.aboutText}>
                  {p}
                </p>
              ))}
              <Link to="/about" className={`btn btnPrimary ${styles.aboutBtn}`}>
                Learn More <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <img
                src={aboutContent.image}
                alt="Modern MediSlot AI hospital building with advanced medical facilities"
                className={styles.aboutImage}
                loading="lazy"
                width={800}
                height={600}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Medical Services preview */}
      <section className="section sectionAlt" aria-labelledby="services-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Our Medical Services" subtitle="Comprehensive care across all major specialties" />
          </ScrollReveal>
          <div className={styles.servicesGrid}>
            {services.slice(0, 3).map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 100}>
                <article className={styles.serviceCard}>
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <div className={styles.serviceBody}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <div className={styles.centerBtn}>
            <Link to="/services" className="btn btnOutline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* AI Features highlight */}
      <section className={`section ${styles.aiSection}`} aria-labelledby="ai-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              title="AI-Powered Scheduling"
              subtitle="Intelligent automation that keeps your appointments optimized"
              light
            />
          </ScrollReveal>
          <div className={styles.aiGrid}>
            {aiFeatures.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Zap;
              return (
                <ScrollReveal key={feature.title} delay={i * 100}>
                  <article className={styles.aiCard}>
                    <Icon size={28} aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="How It Works" subtitle="Book your appointment in four simple steps" />
          </ScrollReveal>
          <div className={styles.stepsGrid}>
            {howItWorks.map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 120}>
                <article className={styles.stepCard}>
                  <span className={styles.stepNumber}>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section sectionAlt" aria-labelledby="why-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Why Choose MediSlot AI" subtitle="The smarter way to manage healthcare appointments" />
          </ScrollReveal>
          <div className={styles.whyGrid}>
            {whyChooseUs.map((item, i) => {
              const Icon = iconMap[item.icon] || Shield;
              return (
                <ScrollReveal key={item.title} delay={i * 80}>
                  <article className={styles.whyCard}>
                    <div className={styles.whyIcon}>
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" aria-labelledby="testimonials-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Patient Testimonials" subtitle="Trusted by thousands of patients nationwide" />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <TestimonialCarousel testimonials={testimonials} />
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="section sectionAlt" aria-labelledby="faq-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Frequently Asked Questions" subtitle="Everything you need to know about our booking system" />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <FAQAccordion items={faqItems.slice(0, 4)} />
          </ScrollReveal>
          <div className={styles.centerBtn}>
            <Link to="/contact#faq" className="btn btnOutline">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className={`section ${styles.newsletter}`} aria-labelledby="newsletter-title">
        <div className="container">
          <ScrollReveal>
            <div className={styles.newsletterInner}>
              <div>
                <h2 id="newsletter-title">Stay Updated on Your Health</h2>
                <p>Subscribe for wellness tips, appointment reminders, and AI scheduling updates.</p>
              </div>
              <NewsletterForm />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
