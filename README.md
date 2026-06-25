# MediSlot AI — Hospital Appointment Booking

AI-powered hospital appointment platform with **user authentication**, **real email OTP verification**, and intelligent slot management.

**Tagline:** Slot Analysis, AI/ML Filling Canceled Slots

## Features

- User registration & login with JWT authentication
- Email verification OTP on signup (real emails via SMTP)
- Protected booking flow with email OTP + confirmation emails
- Patient dashboard with appointment history & notifications
- Contact form sends real emails (admin + auto-reply)
- 10-page responsive React frontend + Express API backend

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | React 19, Vite, React Router, CSS Modules, Lucide icons |
| Backend | Express, SQLite, JWT, bcrypt, Nodemailer |
| Email | SMTP (Gmail, Outlook, SendGrid, etc.) |

---

## Setup (Required)

### 1. Install dependencies

```bash
cd medislot-ai
npm install
```

### 2. Configure email (REQUIRED for OTP & notifications)

```bash
cp .env.example .env
```

Edit `.env` with your SMTP credentials:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
SMTP_FROM="MediSlot AI" <your-email@gmail.com>
ADMIN_EMAIL=your-email@gmail.com
JWT_SECRET=use-a-long-random-secret-here
```

#### Gmail App Password setup

1. Enable 2-Factor Authentication on your Google account
2. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Create an app password for "Mail"
4. Paste the 16-character password into `SMTP_PASS`

> Without SMTP configured, registration OTP, booking codes, and contact emails **will not send**.

### 3. Run the app (frontend + backend together)

```bash
npm run dev
```

| Service | URL |
|---------|-----|
| Website | http://localhost:5173 |
| API | http://localhost:3001/api/health |

---

## User Flow

1. **Register** at `/register` → receive 6-digit OTP email → verify account
2. **Login** at `/login` → access dashboard and booking
3. **Book** at `/book` → fill form → receive OTP email → confirm → receive confirmation email
4. **Dashboard** at `/dashboard` → view appointments & notifications
5. **Contact** at `/contact` → sends email to admin + auto-reply to you

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | No | Health check + email config status |
| POST | `/api/auth/register` | No | Create account, send verification OTP |
| POST | `/api/auth/verify-email` | No | Verify registration OTP |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Current user profile |
| POST | `/api/appointments/request-otp` | Yes | Send booking OTP email |
| POST | `/api/appointments/confirm` | Yes | Verify OTP, create appointment |
| GET | `/api/appointments` | Yes | List user appointments |
| GET | `/api/appointments/notifications` | Yes | List notifications |
| POST | `/api/contact` | No | Send contact form emails |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend + backend together |
| `npm run dev:client` | Frontend only (port 5173) |
| `npm run dev:server` | Backend only (port 3001) |
| `npm run build` | Production frontend build |
| `npm run preview` | Preview production build |
| `npm start` | Run production API server |

---

## Pages

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Home |
| `/register` | Public | Create account + email verify |
| `/login` | Public | Sign in |
| `/book` | **Login required** | Book appointment with email OTP |
| `/dashboard` | **Login required** | Appointments & notifications |
| `/contact` | Public | Contact form (sends real email) |

---

## Design

- **Primary:** Ocean Blue `#0077B6`
- **Accent:** Dark Navy `#023E8A`
- **Fonts:** Poppins (headings), Inter (body)
