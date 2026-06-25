import { Router } from 'express';
import db from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { saveOtp, verifyOtp } from '../utils/otp.js';
import { sendOtpEmail, sendAppointmentConfirmation } from '../services/email.js';

const router = Router();

/** POST /api/appointments/request-otp — send booking OTP (requires login) */
router.post('/request-otp', requireAuth, async (req, res) => {
  try {
    const { fullName, email, phone, department, doctor, date, timeSlot, joinWaitlist } =
      req.body;

    if (!department || !doctor || !date || !timeSlot) {
      return res.status(400).json({ error: 'All appointment fields are required.' });
    }

    const user = db.prepare(`SELECT * FROM users WHERE id = ?`).get(req.user.id);
    const bookingEmail = (email || user.email).trim().toLowerCase();

    const payload = {
      fullName: fullName || user.full_name,
      email: bookingEmail,
      phone: phone || user.phone,
      department,
      doctor,
      date,
      timeSlot,
      joinWaitlist: Boolean(joinWaitlist),
      userId: user.id,
    };

    const code = saveOtp(bookingEmail, 'booking', payload);
    await sendOtpEmail(bookingEmail, code, 'booking');

    res.json({ message: 'Verification code sent to your email.', email: bookingEmail });
  } catch (err) {
    console.error('[appointments/request-otp]', err.message);
    res.status(500).json({ error: err.message || 'Failed to send verification code.' });
  }
});

/** POST /api/appointments/confirm — verify OTP and create appointment */
router.post('/confirm', requireAuth, async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) {
      return res.status(400).json({ error: 'Email and verification code are required.' });
    }

    const result = verifyOtp(email, code, 'booking');
    if (!result.valid) {
      return res.status(400).json({ error: result.error });
    }

    const data = result.payload;
    if (!data || data.userId !== req.user.id) {
      return res.status(400).json({ error: 'Invalid booking session.' });
    }

    const reference = `APT-${Date.now().toString().slice(-6)}`;

    db.prepare(
      `INSERT INTO appointments (user_id, reference, doctor, department, date, time_slot, status, join_waitlist)
       VALUES (?, ?, ?, ?, ?, ?, 'confirmed', ?)`
    ).run(
      req.user.id,
      reference,
      data.doctor,
      data.department,
      data.date,
      data.timeSlot,
      data.joinWaitlist ? 1 : 0
    );

    db.prepare(
      `INSERT INTO notifications (user_id, type, message) VALUES (?, 'reminder', ?)`
    ).run(
      req.user.id,
      `Appointment confirmed with ${data.doctor} on ${data.date} at ${data.timeSlot}. Reference: ${reference}`
    );

    if (data.joinWaitlist) {
      db.prepare(
        `INSERT INTO notifications (user_id, type, message) VALUES (?, 'waitlist', ?)`
      ).run(req.user.id, 'You are on the waiting list. AI will notify you when earlier slots open.');
    }

    await sendAppointmentConfirmation(data.email, {
      fullName: data.fullName,
      reference,
      doctor: data.doctor,
      department: data.department,
      date: data.date,
      timeSlot: data.timeSlot,
    });

    res.status(201).json({
      message: 'Appointment confirmed.',
      appointment: {
        reference,
        doctor: data.doctor,
        department: data.department,
        date: data.date,
        timeSlot: data.timeSlot,
        status: 'confirmed',
        joinWaitlist: data.joinWaitlist,
      },
    });
  } catch (err) {
    console.error('[appointments/confirm]', err.message);
    res.status(500).json({ error: err.message || 'Failed to confirm appointment.' });
  }
});

/** GET /api/appointments — list current user's appointments */
router.get('/', requireAuth, (req, res) => {
  const rows = db
    .prepare(
      `SELECT reference, doctor, department, date, time_slot as timeSlot, status, join_waitlist as joinWaitlist, created_at as createdAt
       FROM appointments WHERE user_id = ? ORDER BY date DESC`
    )
    .all(req.user.id);

  res.json({
    appointments: rows.map((r) => ({
      id: r.reference,
      doctor: r.doctor,
      department: r.department,
      date: r.date,
      time: r.timeSlot,
      status: r.status,
      joinWaitlist: Boolean(r.joinWaitlist),
    })),
  });
});

/** GET /api/appointments/notifications — list user notifications */
router.get('/notifications', requireAuth, (req, res) => {
  const rows = db
    .prepare(
      `SELECT id, type, message, read, created_at as createdAt
       FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 20`
    )
    .all(req.user.id);

  res.json({
    notifications: rows.map((n) => ({
      id: n.id,
      type: n.type,
      message: n.message,
      read: Boolean(n.read),
      time: formatRelativeTime(n.createdAt),
    })),
  });
});

function formatRelativeTime(isoDate) {
  const diff = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} minute${mins > 1 ? 's' : ''} ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

export default router;
