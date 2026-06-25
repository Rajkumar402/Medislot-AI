import { Link } from 'react-router-dom';
import { Star, Calendar, Users } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import { doctors } from '../data/content';
import styles from './Doctors.module.css';

export default function Doctors() {
  return (
    <>
      <SEO
        title="Meet Our Doctors"
        description="Meet our team of 120+ board-certified specialists at MediSlot AI Hospital. Book appointments with top-rated physicians."
      />

      <PageHero
        title="Meet Our Doctors"
        subtitle="Board-certified specialists dedicated to your health"
        background="https://picsum.photos/seed/doctors-hero/1920/400"
      />

      <section className="section" aria-labelledby="doctors-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              title="Our Medical Team"
              subtitle="Experienced physicians combining clinical excellence with AI-enhanced care"
            />
          </ScrollReveal>
          <div className={styles.grid}>
            {doctors.map((doctor, i) => (
              <ScrollReveal key={doctor.id} delay={i * 80}>
                <article className={styles.card}>
                  <div className={styles.imageWrap}>
                    <img src={doctor.image} alt={doctor.name} loading="lazy" />
                    <div className={styles.rating}>
                      <Star size={14} fill="currentColor" aria-hidden="true" />
                      {doctor.rating}
                    </div>
                  </div>
                  <div className={styles.body}>
                    <h3>{doctor.name}</h3>
                    <p className={styles.specialty}>{doctor.specialty}</p>
                    <p className={styles.bio}>{doctor.bio}</p>
                    <div className={styles.meta}>
                      <span>
                        <Calendar size={14} aria-hidden="true" /> {doctor.experience}
                      </span>
                      <span>
                        <Users size={14} aria-hidden="true" /> {doctor.patients.toLocaleString()}+ patients
                      </span>
                    </div>
                    <Link to="/book" className={`btn btnPrimary ${styles.bookBtn}`}>
                      Book Appointment
                    </Link>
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
