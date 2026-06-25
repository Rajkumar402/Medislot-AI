import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import styles from './Legal.module.css';

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="MediSlot AI Hospital privacy policy — HIPAA-compliant data practices, patient information protection, and your privacy rights."
      />

      <PageHero title="Privacy Policy" subtitle="Last updated: June 1, 2026" />

      <section className="section" aria-labelledby="privacy-content">
        <div className="container">
          <ScrollReveal>
            <article className={styles.content} id="privacy-content">
              <h2>1. Information We Collect</h2>
              <p>
                MediSlot AI collects personal information you provide when booking appointments,
                including your name, email address, phone number, date of birth, insurance
                information, and medical history relevant to scheduling. We also collect usage
                data from our patient portal and mobile applications.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                Your information is used to facilitate appointment booking, send verification codes
                and reminders, manage waiting lists, power our AI scheduling algorithms, process
                insurance eligibility, and improve our healthcare services. We never sell your
                personal health information to third parties.
              </p>

              <h2>3. HIPAA Compliance</h2>
              <p>
                As a covered entity under HIPAA, MediSlot AI implements administrative, physical,
                and technical safeguards to protect Protected Health Information (PHI). All staff
                undergo regular HIPAA training, and access to patient data is governed by
                role-based permissions with comprehensive audit logging.
              </p>

              <h2>4. AI and Automated Decision-Making</h2>
              <p>
                Our AI scheduling system uses anonymized appointment patterns to optimize slot
                allocation. Individual patient data used for no-show prediction is processed
                locally and never shared externally. You may request human review of any
                AI-assisted scheduling decision.
              </p>

              <h2>5. Data Security</h2>
              <p>
                All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Our
                infrastructure is hosted in SOC 2 Type II certified data centers with 24/7
                monitoring and regular penetration testing.
              </p>

              <h2>6. Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal information, opt
                out of marketing communications, and request a copy of your data. Contact our
                Privacy Officer at privacy@medislot.ai to exercise these rights.
              </p>

              <h2>7. Contact</h2>
              <p>
                For privacy-related inquiries, contact our Data Protection Officer at
                privacy@medislot.ai or write to: MediSlot AI Hospital, 2500 Healthcare Boulevard,
                Boston, MA 02115.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
