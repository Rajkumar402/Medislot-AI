import { Router } from 'express';
import { sendContactEmails } from '../services/email.js';

const router = Router();

/** POST /api/contact — send contact form emails */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    await sendContactEmails({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || 'Not provided',
      subject: subject.trim(),
      message: message.trim(),
    });

    res.json({ message: 'Message sent successfully. Check your email for a confirmation.' });
  } catch (err) {
    console.error('[contact]', err.message);
    res.status(500).json({ error: err.message || 'Failed to send message.' });
  }
});

export default router;
