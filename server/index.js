import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import appointmentRoutes from './routes/appointments.js';
import contactRoutes from './routes/contact.js';
import { isEmailConfigured } from './services/email.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

/** Health check — confirms API and email config status */
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    emailConfigured: isEmailConfigured(),
    message: isEmailConfigured()
      ? 'API ready. SMTP email is configured.'
      : 'API running but SMTP is NOT configured — copy .env.example to .env',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/contact', contactRoutes);

app.use((err, _req, res, _next) => {
  console.error('[server error]', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`\n  MediSlot AI API running at http://localhost:${PORT}`);
  console.log(`  Email configured: ${isEmailConfigured() ? 'YES' : 'NO — set SMTP in .env'}\n`);
});
