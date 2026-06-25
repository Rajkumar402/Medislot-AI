import { MapPin, Phone, Mail, Clock, Briefcase } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import ContactForm from '../components/ui/ContactForm';
import FAQAccordion from '../components/ui/FAQAccordion';
import { siteConfig, faqItems, insurancePartners, careers } from '../data/content';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact MediSlot AI Hospital for appointments, inquiries, and support. View location, FAQ, insurance partners, and career opportunities."
      />

      <PageHero
        title="Contact Us"
        subtitle="We're here to help with your healthcare needs"
        background="https://picsum.photos/seed/contact-hero/1920/400"
      />

      {/* Contact info + form */}
      <section className="section" aria-labelledby="contact-title">
        <div className="container">
          <div className={styles.contactGrid}>
            <ScrollReveal>
              <SectionHeader title="Get In Touch" subtitle="Reach out for appointments, billing, or general inquiries" align="left" />
              <ul className={styles.infoList} role="list">
                <li>
                  <MapPin size={20} aria-hidden="true" />
                  <div>
                    <strong>Address</strong>
                    <p>{siteConfig.address}</p>
                  </div>
                </li>
                <li>
                  <Phone size={20} aria-hidden="true" />
                  <div>
                    <strong>Phone</strong>
                    <p>
                      <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}>{siteConfig.phone}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <Mail size={20} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    <p>
                      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <Clock size={20} aria-hidden="true" />
                  <div>
                    <strong>Hours</strong>
                    <p>{siteConfig.hours}</p>
                  </div>
                </li>
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="section sectionAlt" aria-labelledby="map-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Location & Directions" subtitle="Find us in Boston's Medical District" />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className={styles.mapWrap}>
              <iframe
                title="MediSlot AI Hospital location on Google Maps"
                src="https://maps.google.com/maps?q=250+Healthcare+Boulevard+Boston+MA&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className={styles.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="section" aria-labelledby="insurance-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Insurance Partners" subtitle="We accept most major insurance plans" />
          </ScrollReveal>
          <div className={styles.insuranceGrid}>
            {insurancePartners.map((partner, i) => (
              <ScrollReveal key={partner} delay={(i % 4) * 60}>
                <div className={styles.insuranceItem}>{partner}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section sectionAlt" aria-labelledby="faq-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Frequently Asked Questions" subtitle="Common questions about booking and our AI system" />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <FAQAccordion items={faqItems} />
          </ScrollReveal>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="section" aria-labelledby="careers-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Careers" subtitle="Join our team of healthcare innovators" />
          </ScrollReveal>
          <div className={styles.careersList}>
            {careers.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 80}>
                <article className={styles.jobCard}>
                  <div>
                    <h3>{job.title}</h3>
                    <p className={styles.jobMeta}>
                      {job.department} · {job.type} · {job.location}
                    </p>
                  </div>
                  <button className="btn btnOutline">
                    <Briefcase size={16} aria-hidden="true" /> Apply Now
                  </button>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
