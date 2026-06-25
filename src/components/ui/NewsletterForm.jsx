import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { validateNewsletterEmail } from '../../utils/validation';
import styles from './NewsletterForm.module.css';

/**
 * Newsletter subscription form with email validation.
 */
export default function NewsletterForm({ compact = false }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateNewsletterEmail(email);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  if (subscribed) {
    return (
      <div className={`${styles.success} ${compact ? styles.compactSuccess : ''}`} role="status">
        <CheckCircle size={18} aria-hidden="true" />
        <span>You&apos;re subscribed! Check your inbox to confirm.</span>
      </div>
    );
  }

  return (
    <form
      className={`${styles.form} ${compact ? styles.compact : ''}`}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Newsletter subscription"
    >
      <div className={styles.inputWrap}>
        <Mail size={18} className={styles.icon} aria-hidden="true" />
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Enter your email"
          aria-label="Email address for newsletter"
          aria-invalid={!!error}
          aria-describedby={error ? 'newsletter-error' : undefined}
        />
      </div>
      {error && (
        <span id="newsletter-error" className={styles.error} role="alert">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </span>
      )}
      <button type="submit" className={`btn ${compact ? styles.compactBtn : 'btnPrimary'}`}>
        Subscribe
      </button>
    </form>
  );
}
