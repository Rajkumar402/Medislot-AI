import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Mail, Lock, Phone, Shield, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isValidOTP } from '../utils/validation';
import SEO from '../components/ui/SEO';
import ScrollReveal from '../components/ui/ScrollReveal';
import styles from './Auth.module.css';

export default function Register() {
  const { register, verifyEmail, resendOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState(location.state?.verify ? 'verify' : 'register');
  const [form, setForm] = useState({
    fullName: '',
    email: location.state?.email || '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.verify && location.state?.email) {
      setStep('verify');
      setForm((f) => ({ ...f, email: location.state.email }));
    }
  }, [location.state]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const data = await register(form.fullName, form.email, form.password, form.phone);
      setMessage(data.message);
      setStep('verify');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!isValidOTP(otp)) {
      setError('Enter a valid 6-digit code from your email.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await verifyEmail(form.email, otp);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setMessage('');
    try {
      const data = await resendOtp(form.email, 'register');
      setMessage(data.message);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <SEO title="Register" description="Create your MediSlot AI patient account with email verification." />
      <section className={styles.page}>
        <div className={`container ${styles.wrap}`}>
          <ScrollReveal>
            <div className={styles.card}>
              {step === 'register' ? (
                <>
                  <h1>Create Account</h1>
                  <p className={styles.subtitle}>Register to book appointments and access your dashboard</p>

                  {error && (
                    <div className={styles.errorBanner} role="alert">
                      <AlertCircle size={16} aria-hidden="true" /> {error}
                    </div>
                  )}

                  <form onSubmit={handleRegister} className={styles.form} noValidate>
                    <div className={styles.field}>
                      <label htmlFor="reg-name">Full Name</label>
                      <div className={styles.inputWrap}>
                        <User size={18} aria-hidden="true" />
                        <input id="reg-name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required placeholder="John Doe" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="reg-email">Email</label>
                      <div className={styles.inputWrap}>
                        <Mail size={18} aria-hidden="true" />
                        <input id="reg-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="you@email.com" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="reg-phone">Phone</label>
                      <div className={styles.inputWrap}>
                        <Phone size={18} aria-hidden="true" />
                        <input id="reg-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 123-4567" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="reg-password">Password</label>
                      <div className={styles.inputWrap}>
                        <Lock size={18} aria-hidden="true" />
                        <input id="reg-password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required placeholder="Min. 8 characters" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="reg-confirm">Confirm Password</label>
                      <div className={styles.inputWrap}>
                        <Lock size={18} aria-hidden="true" />
                        <input id="reg-confirm" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required placeholder="Repeat password" />
                      </div>
                    </div>
                    <button type="submit" className={`btn btnPrimary ${styles.submit}`} disabled={loading}>
                      {loading ? <><Loader2 size={18} className={styles.spin} /> Creating...</> : 'Create Account'}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <div className={styles.verifyIcon}><Shield size={32} aria-hidden="true" /></div>
                  <h1>Verify Your Email</h1>
                  <p className={styles.subtitle}>
                    We sent a 6-digit code to <strong>{form.email}</strong>
                  </p>

                  {message && <div className={styles.successBanner} role="status">{message}</div>}
                  {error && (
                    <div className={styles.errorBanner} role="alert">
                      <AlertCircle size={16} aria-hidden="true" /> {error}
                    </div>
                  )}

                  <form onSubmit={handleVerify} className={styles.form}>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="000000"
                      className={styles.otpInput}
                      autoComplete="one-time-code"
                      aria-label="Verification code"
                    />
                    <button type="submit" className={`btn btnPrimary ${styles.submit}`} disabled={loading}>
                      {loading ? <><Loader2 size={18} className={styles.spin} /> Verifying...</> : 'Verify & Continue'}
                    </button>
                    <button type="button" className={styles.resendBtn} onClick={handleResend}>
                      Resend code
                    </button>
                  </form>
                </>
              )}

              <p className={styles.switch}>
                Already have an account? <Link to="/login">Sign in</Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
