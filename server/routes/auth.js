import { Router } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';
import { signToken, requireAuth } from '../middleware/auth.js';
import { saveOtp, verifyOtp } from '../utils/otp.js';
import { sendOtpEmail } from '../services/email.js';

const router = Router();

/** POST /api/auth/register — create account and send email verification OTP */
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;

    if (!fullName?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = db.prepare(`SELECT id FROM users WHERE email = ?`).get(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const result = db
      .prepare(
        `INSERT INTO users (full_name, email, password_hash, phone) VALUES (?, ?, ?, ?)`
      )
      .run(fullName.trim(), normalizedEmail, passwordHash, phone?.trim() || null);

    const code = saveOtp(normalizedEmail, 'register');
    await sendOtpEmail(normalizedEmail, code, 'register');

    res.status(201).json({
      message: 'Account created. Check your email for a verification code.',
      email: normalizedEmail,
      userId: result.lastInsertRowid,
    });
  } catch (err) {
    console.error('[auth/register]', err.message);
    res.status(500).json({ error: err.message || 'Registration failed.' });
  }
});

/** POST /api/auth/verify-email — verify registration OTP and activate account */
router.post('/verify-email', async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) {
      return res.status(400).json({ error: 'Email and verification code are required.' });
    }

    const result = verifyOtp(email, code, 'register');
    if (!result.valid) {
      return res.status(400).json({ error: result.error });
    }

    const user = db
      .prepare(`SELECT * FROM users WHERE email = ?`)
      .get(email.trim().toLowerCase());

    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    db.prepare(`UPDATE users SET email_verified = 1 WHERE id = ?`).run(user.id);

    const token = signToken(user);
    res.json({
      message: 'Email verified successfully.',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        emailVerified: true,
      },
    });
  } catch (err) {
    console.error('[auth/verify-email]', err.message);
    res.status(500).json({ error: err.message || 'Verification failed.' });
  }
});

/** POST /api/auth/resend-otp — resend verification code */
router.post('/resend-otp', async (req, res) => {
  try {
    const { email, purpose = 'register' } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required.' });

    const normalizedEmail = email.trim().toLowerCase();

    if (purpose === 'register') {
      const user = db.prepare(`SELECT id FROM users WHERE email = ?`).get(normalizedEmail);
      if (!user) return res.status(404).json({ error: 'User not found.' });
    }

    const code = saveOtp(normalizedEmail, purpose);
    await sendOtpEmail(normalizedEmail, code, purpose);

    res.json({ message: 'Verification code sent to your email.' });
  } catch (err) {
    console.error('[auth/resend-otp]', err.message);
    res.status(500).json({ error: err.message || 'Failed to send verification code.' });
  }
});

/** POST /api/auth/login — authenticate with email and password */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = db
      .prepare(`SELECT * FROM users WHERE email = ?`)
      .get(email.trim().toLowerCase());

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    if (!user.email_verified) {
      const code = saveOtp(user.email, 'register');
      await sendOtpEmail(user.email, code, 'register');
      return res.status(403).json({
        error: 'Email not verified. A new verification code has been sent.',
        needsVerification: true,
        email: user.email,
      });
    }

    const token = signToken(user);
    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        emailVerified: Boolean(user.email_verified),
      },
    });
  } catch (err) {
    console.error('[auth/login]', err.message);
    res.status(500).json({ error: err.message || 'Login failed.' });
  }
});

/** GET /api/auth/me — get current user profile */
router.get('/me', requireAuth, (req, res) => {
  const user = db.prepare(`SELECT * FROM users WHERE id = ?`).get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  res.json({
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    phone: user.phone,
    emailVerified: Boolean(user.email_verified),
  });
});

export default router;
