import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import styles from './Legal.module.css';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms and conditions for using MediSlot AI Hospital appointment booking platform, patient portal, and AI scheduling services."
      />

      <PageHero title="Terms & Conditions" subtitle="Last updated: June 1, 2026" />

      <section className="section" aria-labelledby="terms-content">
        <div className="container">
          <ScrollReveal>
            <article className={styles.content} id="terms-content">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing MediSlot AI&apos;s website, patient portal, or booking system, you
                agree to these Terms & Conditions. If you do not agree, please do not use our
                services.
              </p>

              <h2>2. Appointment Booking</h2>
              <p>
                Appointments booked through our platform are subject to availability and
                confirmation. Email verification is required for all new bookings. You are
                responsible for providing accurate personal and medical information. Repeated
                no-shows may result in booking restrictions.
              </p>

              <h2>3. AI Scheduling Services</h2>
              <p>
                Our AI-powered scheduling, no-show prediction, and automatic waitlist management
                are assistive tools designed to optimize appointment availability. They do not
                replace clinical judgment. MediSlot AI reserves the right to modify AI
                recommendations based on operational needs.
              </p>

              <h2>4. Cancellation Policy</h2>
              <p>
                Cancellations must be made at least 24 hours before your scheduled appointment.
                Late cancellations or no-shows may incur a fee as determined by your insurance
                plan. When you cancel, your slot may be automatically offered to waitlisted
                patients through our AI system.
              </p>

              <h2>5. Patient Responsibilities</h2>
              <p>
                You agree to arrive on time for appointments, bring required documentation and
                insurance cards, and notify us of any changes to your contact information. You
                must maintain the confidentiality of your account credentials and OTP verification
                codes.
              </p>

              <h2>6. Limitation of Liability</h2>
              <p>
                MediSlot AI provides scheduling services and is not liable for delays caused by
                factors outside our control, including system outages, natural disasters, or
                provider unavailability. Our total liability is limited to the amount paid for
                the specific service in question.
              </p>

              <h2>7. Modifications</h2>
              <p>
                We may update these terms periodically. Continued use of our services after
                changes constitutes acceptance. Material changes will be communicated via email
                to registered patients.
              </p>

              <h2>8. Governing Law</h2>
              <p>
                These terms are governed by the laws of the Commonwealth of Massachusetts. Any
                disputes shall be resolved in the courts of Suffolk County, Boston, MA.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
