import db from '../db.js';

/** Generate a random 6-digit OTP string */
export function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/**
 * Store OTP in database with 10-minute expiry.
 * @param {string} email
 * @param {string} purpose - register | booking | login
 * @param {object|null} payload - optional JSON payload (e.g. pending booking data)
 */
export function saveOtp(email, purpose, payload = null) {
  const code = generateOtpCode();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  db.prepare(
    `UPDATE otp_codes SET used = 1 WHERE email = ? AND purpose = ? AND used = 0`
  ).run(email.toLowerCase(), purpose);

  db.prepare(
    `INSERT INTO otp_codes (email, code, purpose, payload, expires_at) VALUES (?, ?, ?, ?, ?)`
  ).run(email.toLowerCase(), code, purpose, payload ? JSON.stringify(payload) : null, expiresAt);

  return code;
}

/**
 * Verify OTP code — marks as used on success.
 */
export function verifyOtp(email, code, purpose) {
  const row = db
    .prepare(
      `SELECT * FROM otp_codes
       WHERE email = ? AND code = ? AND purpose = ? AND used = 0
       ORDER BY created_at DESC LIMIT 1`
    )
    .get(email.toLowerCase(), code, purpose);

  if (!row) return { valid: false, error: 'Invalid verification code.' };
  if (new Date(row.expires_at) < new Date()) {
    return { valid: false, error: 'Verification code has expired. Please request a new one.' };
  }

  db.prepare(`UPDATE otp_codes SET used = 1 WHERE id = ?`).run(row.id);
  return {
    valid: true,
    payload: row.payload ? JSON.parse(row.payload) : null,
  };
}
