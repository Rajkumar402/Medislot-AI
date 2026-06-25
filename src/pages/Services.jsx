import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Video, AlertTriangle } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import { services, healthPackages, departments, siteConfig } from '../data/content';
import styles from './Services.module.css';

export default function Services() {
  return (
    <>
      <SEO
        title="Medical Services"
        description="Explore MediSlot AI medical services including cardiology, neurology, orthopedics, health packages, emergency care, and online consultations."
      />

      <PageHero
        title="Our Medical Services"
        subtitle="Comprehensive healthcare across 30+ departments"
        background="https://picsum.photos/seed/services-hero/1920/400"
      />

      {/* Services grid */}
      <section className="section" aria-labelledby="services-grid-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Specialty Care" subtitle="World-class treatment across every major medical field" />
          </ScrollReveal>
          <div className={styles.servicesGrid}>
            {services.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 80}>
                <article className={styles.serviceCard}>
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <div className={styles.serviceBody}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link to="/book" className={styles.bookLink}>
                      Book Appointment <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Health Packages */}
      <section className="section sectionAlt" aria-labelledby="packages-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Health Packages" subtitle="Preventive care plans designed for every lifestyle" />
          </ScrollReveal>
          <div className={styles.packagesGrid}>
            {healthPackages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 100}>
                <article className={`${styles.packageCard} ${pkg.popular ? styles.popular : ''}`}>
                  {pkg.popular && <span className={styles.popularBadge}>Most Popular</span>}
                  <h3>{pkg.name}</h3>
                  <p className={styles.price}>{pkg.price}</p>
                  <p className={styles.duration}>{pkg.duration}</p>
                  <ul className={styles.features}>
                    {pkg.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link to="/book" className={`btn ${pkg.popular ? 'btnPrimary' : 'btnOutline'}`}>
                    Get Started
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className={`section ${styles.emergency}`} aria-labelledby="emergency-title">
        <div className="container">
          <ScrollReveal>
            <div className={styles.emergencyInner}>
              <AlertTriangle size={48} aria-hidden="true" />
              <div>
                <h2 id="emergency-title">Emergency Services</h2>
                <p>
                  Our 24/7 emergency department is equipped with Level I trauma capabilities. For
                  life-threatening emergencies, call {siteConfig.emergencyPhone}. For urgent care,
                  call {siteConfig.phone}.
                </p>
              </div>
              <a href={`tel:${siteConfig.emergencyPhone}`} className="btn btnWhite">
                <Phone size={18} aria-hidden="true" /> Call Emergency
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Departments */}
      <section className="section" aria-labelledby="departments-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Departments" subtitle="Full spectrum of medical specialties under one roof" />
          </ScrollReveal>
          <div className={styles.departmentsGrid}>
            {departments.map((dept, i) => (
              <ScrollReveal key={dept} delay={(i % 4) * 60}>
                <div className={styles.deptItem}>{dept}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Online Consultation */}
      <section className="section sectionAlt" aria-labelledby="telehealth-title">
        <div className="container">
          <ScrollReveal>
            <div className={styles.telehealth}>
              <div>
                <SectionHeader
                  title="Online Consultation"
                  subtitle="Connect with specialists from the comfort of your home"
                  align="left"
                />
                <p className={styles.telehealthText}>
                  Secure HIPAA-compliant video consultations with board-certified physicians.
                  Available for follow-ups, second opinions, and non-emergency medical advice.
                  Integrated with our AI scheduling for seamless in-person transitions when needed.
                </p>
                <Link to="/book" className="btn btnPrimary">
                  <Video size={18} aria-hidden="true" /> Schedule Virtual Visit
                </Link>
              </div>
              <img
                src="https://picsum.photos/seed/telehealth/600/400"
                alt="Doctor conducting an online video consultation with a patient"
                className={styles.telehealthImg}
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
