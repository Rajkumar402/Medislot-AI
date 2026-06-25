import nodemailer from 'nodemailer';

let transporter = null;

/**
 * Initialize SMTP transporter from environment variables.
 * Supports Gmail, Outlook, SendGrid, or any SMTP provider.
 */
async function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error(
      'SMTP is not configured. Copy .env.example to .env and set SMTP_HOST, SMTP_USER, and SMTP_PASS.'
    );
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.verify();
  console.log('[email] SMTP connection verified');
  return transporter;
}

const fromAddress = () =>
  process.env.SMTP_FROM || `"MediSlot AI" <${process.env.SMTP_USER}>`;

/**
 * Send a 6-digit OTP verification email.
 */
export async function sendOtpEmail(to, code, purpose = 'verification') {
  const transport = await getTransporter();

  const subjects = {
    register: 'Verify your MediSlot AI account',
    booking: 'Your appointment verification code',
    login: 'Your MediSlot AI login code',
  };

  const messages = {
    register: 'Use this code to verify your email and activate your patient account:',
    booking: 'Use this code to confirm your hospital appointment booking:',
    login: 'Use this code to complete your sign-in:',
  };

  const info = await transport.sendMail({
    from: fromAddress(),
    to,
    subject: subjects[purpose] || 'MediSlot AI verification code',
    text: `${messages[purpose] || 'Your verification code is:'} ${code}\n\nThis code expires in 10 minutes.\n\nIf you did not request this, ignore this email.`,
    html: `
      <div style="font-family: Poppins, Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px; background: #f8fbfd; border-radius: 12px;">
        <h2 style="color: #023E8A; margin-bottom: 8px;">MediSlot AI</h2>
        <p style="color: #5a6b7d; line-height: 1.6;">${messages[purpose] || 'Your verification code is:'}</p>
        <div style="font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #0077B6; background: #fff; padding: 20px; text-align: center; border-radius: 8px; margin: 24px 0;">${code}</div>
        <p style="color: #8a9bab; font-size: 14px;">This code expires in <strong>10 minutes</strong>.</p>
        <p style="color: #8a9bab; font-size: 13px;">If you did not request this, you can safely ignore this email.</p>
      </div>
    `,
  });

  console.log(`[email] OTP sent to ${to} (${info.messageId})`);
  return info;
}

/**
 * Send appointment confirmation email after successful booking.
 */
export async function sendAppointmentConfirmation(to, appointment) {
  const transport = await getTransporter();

  const info = await transport.sendMail({
    from: fromAddress(),
    to,
    subject: `Appointment Confirmed — ${appointment.reference}`,
    text: `Dear ${appointment.fullName},\n\nYour appointment is confirmed.\n\nReference: ${appointment.reference}\nDoctor: ${appointment.doctor}\nDepartment: ${appointment.department}\nDate: ${appointment.date}\nTime: ${appointment.timeSlot}\n\nThank you for choosing MediSlot AI Hospital.`,
    html: `
      <div style="font-family: Poppins, Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px; background: #f8fbfd; border-radius: 12px;">
        <h2 style="color: #023E8A;">Appointment Confirmed</h2>
        <p style="color: #5a6b7d;">Dear ${appointment.fullName}, your appointment has been successfully booked.</p>
        <table style="width: 100%; margin: 20px 0; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #8a9bab;">Reference</td><td style="padding: 8px 0; font-weight: 600; color: #023E8A;">${appointment.reference}</td></tr>
          <tr><td style="padding: 8px 0; color: #8a9bab;">Doctor</td><td style="padding: 8px 0;">${appointment.doctor}</td></tr>
          <tr><td style="padding: 8px 0; color: #8a9bab;">Department</td><td style="padding: 8px 0;">${appointment.department}</td></tr>
          <tr><td style="padding: 8px 0; color: #8a9bab;">Date</td><td style="padding: 8px 0;">${appointment.date}</td></tr>
          <tr><td style="padding: 8px 0; color: #8a9bab;">Time</td><td style="padding: 8px 0;">${appointment.timeSlot}</td></tr>
        </table>
        <p style="color: #0077B6; font-weight: 600;">Thank you for choosing MediSlot AI Hospital.</p>
      </div>
    `,
  });

  console.log(`[email] Confirmation sent to ${to} (${info.messageId})`);
  return info;
}

/**
 * Send contact form notification to hospital inbox and auto-reply to patient.
 */
export async function sendContactEmails({ name, email, phone, subject, message }) {
  const transport = await getTransporter();
  const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;

  await transport.sendMail({
    from: fromAddress(),
    to: adminEmail,
    replyTo: email,
    subject: `[Contact] ${subject}`,
    text: `From: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    html: `<p><strong>From:</strong> ${name}<br><strong>Email:</strong> ${email}<br><strong>Phone:</strong> ${phone}</p><p>${message}</p>`,
  });

  await transport.sendMail({
    from: fromAddress(),
    to: email,
    subject: 'We received your message — MediSlot AI',
    text: `Dear ${name},\n\nThank you for contacting MediSlot AI Hospital. We received your message regarding "${subject}" and will respond within 24 hours.\n\nBest regards,\nMediSlot AI Care Team`,
    html: `<p>Dear ${name},</p><p>Thank you for contacting MediSlot AI Hospital. We received your message regarding <strong>${subject}</strong> and will respond within 24 hours.</p><p>Best regards,<br>MediSlot AI Care Team</p>`,
  });
}

/** Check if SMTP env vars are present (for health endpoint) */
export function isEmailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}
