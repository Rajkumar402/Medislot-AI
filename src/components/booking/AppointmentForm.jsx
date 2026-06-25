import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Mail,
  Shield,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import { doctors, departments, timeSlots } from '../../data/content';
import { validateBookingForm, isValidOTP } from '../../utils/validation';
import { useAuth } from '../../context/AuthContext';
import { appointmentsApi } from '../../services/api';
import styles from './AppointmentForm.module.css';

const STEPS = ['details', 'verify', 'confirm'];

/**
 * Multi-step booking with real email OTP via backend API.
 * Requires authenticated user — pre-fills profile data.
 */
export default function AppointmentForm() {
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState('details');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    department: '',
    doctor: '',
    date: '',
    timeSlot: '',
    joinWaitlist: false,
  });
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableSlots, setAvailableSlots] = useState(timeSlots);
  const [slotUpdateMsg, setSlotUpdateMsg] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  /* Pre-fill from logged-in user profile */
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.fullName || prev.fullName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  const filteredDoctors = formData.department
    ? doctors.filter((d) => {
        const deptMap = {
          Cardiology: 'Cardiology',
          Neurology: 'Neurologist',
          Orthopedics: 'Orthopedic Surgeon',
          Pediatrics: 'Pediatrician',
          Oncology: 'Oncologist',
          Dermatology: 'Dermatologist',
        };
        return d.specialty.includes(deptMap[formData.department] || formData.department);
      })
    : doctors;

  /* Simulated live slot updates (frontend demo) */
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7 && availableSlots.length > 2) {
        const canceledIdx = Math.floor(Math.random() * availableSlots.length);
        const canceledSlot = availableSlots[canceledIdx];
        const newSlots = availableSlots.filter((_, i) => i !== canceledIdx);
        setAvailableSlots(newSlots);
        setSlotUpdateMsg(`Slot ${canceledSlot} canceled — AI analyzing waitlist...`);
        setTimeout(() => {
          setAvailableSlots([...newSlots, canceledSlot].sort());
          setSlotUpdateMsg(`AI refilled: ${canceledSlot} reassigned from waiting list.`);
          setTimeout(() => setSlotUpdateMsg(''), 5000);
        }, 1500);
      }
    }, 12000);
    return () => clearInterval(interval);
  }, [availableSlots]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setApiError('');
  };

  /** Step 1 — validate and send real OTP email via API */
  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setApiError('');
    try {
      await appointmentsApi.requestOtp(formData);
      setStep('verify');
      setOtp('');
      setOtpError('');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /** Step 2 — verify OTP and confirm booking (sends confirmation email) */
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!isValidOTP(otp)) {
      setOtpError('Please enter a valid 6-digit verification code');
      return;
    }

    setIsSubmitting(true);
    setOtpError('');
    try {
      const data = await appointmentsApi.confirm({ email: formData.email, code: otp });
      setBookingRef(data.appointment.reference);
      setStep('confirm');
    } catch (err) {
      setOtpError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /** Resend booking OTP — re-requests with full booking payload */
  const resendOtp = async () => {
    setOtpError('');
    setApiError('');
    try {
      await appointmentsApi.requestOtp(formData);
      setSlotUpdateMsg('New verification code sent to your email.');
      setTimeout(() => setSlotUpdateMsg(''), 4000);
    } catch (err) {
      setOtpError(err.message);
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  if (!isAuthenticated) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.loginPrompt}>
          Please <Link to="/login">log in</Link> or <Link to="/register">register</Link> to book an appointment.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <nav className={styles.steps} aria-label="Booking progress">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`${styles.stepItem} ${step === s ? styles.activeStep : ''} ${
              STEPS.indexOf(step) > i ? styles.completedStep : ''
            }`}
          >
            <span className={styles.stepNum}>{i + 1}</span>
            <span className={styles.stepLabel}>
              {s === 'details' ? 'Details' : s === 'verify' ? 'Verify Email' : 'Confirmed'}
            </span>
          </div>
        ))}
      </nav>

      {(slotUpdateMsg || apiError) && (
        <div className={`${styles.slotAlert} ${apiError ? styles.errorAlert : ''}`} role="status">
          {apiError ? (
            <>
              <AlertCircle size={16} aria-hidden="true" /> {apiError}
            </>
          ) : (
            <>
              <RefreshCw size={16} className={styles.spin} aria-hidden="true" /> {slotUpdateMsg}
            </>
          )}
        </div>
      )}

      {step === 'details' && (
        <form onSubmit={handleDetailsSubmit} className={styles.form} noValidate>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="fullName">Full Name *</label>
              <input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} aria-invalid={!!errors.fullName} />
              {errors.fullName && <span className={styles.error}>{errors.fullName}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email Address *</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} aria-invalid={!!errors.email} />
              {errors.email && <span className={styles.error}>{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="phone">Phone Number *</label>
              <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} aria-invalid={!!errors.phone} />
              {errors.phone && <span className={styles.error}>{errors.phone}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="department">Department *</label>
              <select id="department" name="department" value={formData.department} onChange={handleChange}>
                <option value="">Select department</option>
                {departments.slice(0, 6).map((d) => (
                  <option key={d} value={d.split(' ')[0]}>{d}</option>
                ))}
              </select>
              {errors.department && <span className={styles.error}>{errors.department}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="doctor">Preferred Doctor *</label>
              <select id="doctor" name="doctor" value={formData.doctor} onChange={handleChange}>
                <option value="">Select doctor</option>
                {filteredDoctors.map((d) => (
                  <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
                ))}
              </select>
              {errors.doctor && <span className={styles.error}>{errors.doctor}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="date">Preferred Date *</label>
              <input id="date" name="date" type="date" min={minDate} value={formData.date} onChange={handleChange} />
              {errors.date && <span className={styles.error}>{errors.date}</span>}
            </div>
          </div>

          <fieldset className={styles.slotFieldset}>
            <legend><Clock size={16} aria-hidden="true" /> Available Time Slots (Live)</legend>
            <div className={styles.slots}>
              {availableSlots.map((slot) => (
                <label key={slot} className={styles.slotOption}>
                  <input type="radio" name="timeSlot" value={slot} checked={formData.timeSlot === slot} onChange={handleChange} />
                  <span>{slot}</span>
                </label>
              ))}
            </div>
            {errors.timeSlot && <span className={styles.error}>{errors.timeSlot}</span>}
          </fieldset>

          <label className={styles.checkbox}>
            <input type="checkbox" name="joinWaitlist" checked={formData.joinWaitlist} onChange={handleChange} />
            Join waiting list if preferred slot is unavailable (AI auto-fill enabled)
          </label>

          <button type="submit" className="btn btnPrimary" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 size={18} className={styles.spin} /> Sending code...</> : 'Continue to Email Verification'}
          </button>
        </form>
      )}

      {step === 'verify' && (
        <form onSubmit={handleVerifyOtp} className={styles.verifyForm}>
          <div className={styles.verifyIcon}><Mail size={32} aria-hidden="true" /></div>
          <h3>Verify Your Email</h3>
          <p>We sent a 6-digit verification code to <strong>{formData.email}</strong>. Check your inbox (and spam folder).</p>

          <div className={styles.otpField}>
            <label htmlFor="otp" className="sr-only">Verification code</label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); setOtpError(''); }}
              placeholder="000000"
              className={styles.otpInput}
              autoComplete="one-time-code"
            />
          </div>

          {otpError && (
            <p className={styles.error} role="alert"><AlertCircle size={14} aria-hidden="true" /> {otpError}</p>
          )}

          <button type="submit" className="btn btnPrimary" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 size={18} className={styles.spin} /> Confirming...</> : <><Shield size={18} aria-hidden="true" /> Verify & Confirm</>}
          </button>

          <button type="button" className={styles.resendBtn} onClick={resendOtp}>
            Didn&apos;t receive the code? Resend
          </button>
        </form>
      )}

      {step === 'confirm' && (
        <div className={styles.confirmation}>
          <CheckCircle className={styles.confirmIcon} size={64} aria-hidden="true" />
          <h3>Appointment Confirmed!</h3>
          <p>Your appointment is booked and a confirmation email was sent to {formData.email}.</p>
          <dl className={styles.summary}>
            <div><dt>Reference</dt><dd>{bookingRef}</dd></div>
            <div><dt>Patient</dt><dd>{formData.fullName}</dd></div>
            <div><dt>Doctor</dt><dd>{formData.doctor}</dd></div>
            <div><dt>Date & Time</dt><dd>{formData.date} at {formData.timeSlot}</dd></div>
          </dl>
          <p className={styles.confirmNote}>
            <Calendar size={16} aria-hidden="true" /> View this appointment in your{' '}
            <Link to="/dashboard">patient dashboard</Link>.
          </p>
        </div>
      )}
    </div>
  );
}
