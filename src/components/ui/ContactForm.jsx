import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { validateContactForm } from '../../utils/validation';
import { contactApi } from '../../services/api';
import styles from './ContactForm.module.css';

/**
 * Contact form — sends real emails via backend API (admin + auto-reply).
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    setLoading(true);
    setApiError('');
    try {
      await contactApi.send(formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setApiError(err.message);
      setStatus(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Full Name *</label>
          <input
            type="text"
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="John Doe"
          />
          {errors.name && (
            <span id="name-error" className={styles.error} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.name}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email">Email Address *</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="john@example.com"
          />
          {errors.email && (
            <span id="email-error" className={styles.error} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-phone">Phone Number *</label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && (
            <span id="phone-error" className={styles.error} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.phone}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-subject">Subject *</label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            placeholder="Appointment inquiry"
          />
          {errors.subject && (
            <span id="subject-error" className={styles.error} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.subject}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="How can we help you?"
        />
        {errors.message && (
          <span id="message-error" className={styles.error} role="alert">
            <AlertCircle size={14} aria-hidden="true" /> {errors.message}
          </span>
        )}
      </div>

      {apiError && (
        <div className={styles.apiError} role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {apiError}
        </div>
      )}

      {status === 'success' && (
        <div className={styles.success} role="status">
          <CheckCircle size={18} aria-hidden="true" />
          Message sent! Check your email for a confirmation reply.
        </div>
      )}

      <button type="submit" className={`btn btnPrimary ${styles.submit}`} disabled={loading}>
        {loading ? (
          <>
            <Loader2 size={18} className={styles.spin} aria-hidden="true" /> Sending...
          </>
        ) : (
          <>
            <Send size={18} aria-hidden="true" /> Send Message
          </>
        )}
      </button>
    </form>
  );
}
