import { Calendar, Brain, Zap, ListOrdered } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import AppointmentForm from '../components/booking/AppointmentForm';
import { aiFeatures } from '../data/content';
import styles from './Book.module.css';

const featureIcons = { calendar: Calendar, trending: Brain, zap: Zap, list: ListOrdered };

export default function Book() {
  return (
    <>
      <SEO
        title="Book Appointment"
        description="Book your hospital appointment with AI-powered scheduling, real-time slot availability, email verification, and automatic waitlist management."
      />

      <PageHero
        title="Book Appointment"
        subtitle="AI-powered scheduling with real-time slot availability"
        background="https://picsum.photos/seed/book-hero/1920/400"
      />

      {/* AI Features */}
      <section id="ai-features" className="section sectionAlt" aria-labelledby="ai-book-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              title="AI Appointment Intelligence"
              subtitle="Smart scheduling that adapts to cancellations in real time"
            />
          </ScrollReveal>
          <div className={styles.aiGrid}>
            {aiFeatures.map((feature, i) => {
              const Icon = featureIcons[feature.icon] || Zap;
              return (
                <ScrollReveal key={feature.title} delay={i * 100}>
                  <article className={styles.aiCard}>
                    <Icon size={24} aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section" aria-labelledby="booking-form-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              title="Schedule Your Visit"
              subtitle="Complete the form below — email verification required for all bookings"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <AppointmentForm />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
