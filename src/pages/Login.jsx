import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/ui/SEO';
import ScrollReveal from '../components/ui/ScrollReveal';
import styles from './Auth.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      if (err.data?.needsVerification) {
        setNeedsVerification(err.data.email);
        setError(err.message);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Login" description="Sign in to your MediSlot AI patient account." />
      <section className={styles.page}>
        <div className={`container ${styles.wrap}`}>
          <ScrollReveal>
            <div className={styles.card}>
              <h1>Welcome Back</h1>
              <p className={styles.subtitle}>Sign in to book appointments and manage your care</p>

              {error && (
                <div className={styles.errorBanner} role="alert">
                  <AlertCircle size={16} aria-hidden="true" /> {error}
                  {needsVerification && (
                    <Link to="/register" state={{ email: needsVerification, verify: true }} className={styles.verifyLink}>
                      Verify email now
                    </Link>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.field}>
                  <label htmlFor="login-email">Email</label>
                  <div className={styles.inputWrap}>
                    <Mail size={18} aria-hidden="true" />
                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="login-password">Password</label>
                  <div className={styles.inputWrap}>
                    <Lock size={18} aria-hidden="true" />
                    <input
                      id="login-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Your password"
                      required
                      autoComplete="current-password"
                    />
                  </div>
                </div>

                <button type="submit" className={`btn btnPrimary ${styles.submit}`} disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 size={18} className={styles.spin} aria-hidden="true" /> Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn size={18} aria-hidden="true" /> Sign In
                    </>
                  )}
                </button>
              </form>

              <p className={styles.switch}>
                Don&apos;t have an account? <Link to="/register">Create one</Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
