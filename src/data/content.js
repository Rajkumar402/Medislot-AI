/**
 * Centralized content data for MediSlot AI hospital booking platform.
 * Keeps page components clean and makes content updates straightforward.
 */

export const siteConfig = {
  name: 'MediSlot AI',
  tagline: 'Slot Analysis, AI/ML Filling Canceled Slots',
  description:
    'AI-powered hospital appointment booking with real-time slot availability, automatic waitlist management, and intelligent no-show prediction.',
  phone: '+1 (800) 555-0199',
  emergencyPhone: '911',
  email: 'care@medislot.ai',
  address: '2500 Healthcare Boulevard, Medical District, Boston, MA 02115',
  hours: 'Mon–Sat: 7:00 AM – 9:00 PM | Sun: 8:00 AM – 6:00 PM',
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Book', path: '/book' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const socialLinks = [
  { name: 'Facebook', url: 'https://facebook.com', icon: 'facebook' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
  { name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
];

export const heroContent = {
  title: 'Intelligent Hospital Appointment Booking',
  subtitle:
    'Slot analysis, AI/ML filling canceled slots — book with confidence and never miss an opportunity when appointments open up.',
  ctaPrimary: 'Book Appointment',
  ctaSecondary: 'Explore AI Features',
  stats: [
    { value: 50000, suffix: '+', label: 'Appointments Booked' },
    { value: 98, suffix: '%', label: 'Patient Satisfaction' },
    { value: 120, suffix: '+', label: 'Specialist Doctors' },
    { value: 15, suffix: ' min', label: 'Avg. Wait Time Saved' },
  ],
};

export const aboutContent = {
  title: 'About MediSlot Hospital',
  subtitle: 'Redefining healthcare access through intelligent scheduling',
  paragraphs: [
    'MediSlot AI Hospital is a next-generation healthcare facility combining world-class medical expertise with cutting-edge artificial intelligence. Our mission is to eliminate appointment bottlenecks and ensure every patient receives timely, personalized care.',
    'When a patient cancels an appointment, our AI engine instantly analyzes the slot, predicts no-show probability, and automatically fills the opening from our intelligent waiting list — reducing wasted capacity by up to 40%.',
    'Founded in 2018, we serve over 200,000 patients annually across 30+ medical departments, maintaining JCI accreditation and HIPAA-compliant data practices.',
  ],
  image: 'https://picsum.photos/seed/hospital-about/800/600',
  highlights: [
    { title: 'JCI Accredited', desc: 'International quality standards in patient care' },
    { title: 'AI-First Scheduling', desc: 'Machine learning optimizes every available slot' },
    { title: '24/7 Emergency Care', desc: 'Always-ready trauma and critical care units' },
    { title: 'Telehealth Ready', desc: 'Secure online consultations from anywhere' },
  ],
};

export const services = [
  {
    id: 'cardiology',
    title: 'Cardiology',
    description: 'Advanced heart care with AI-assisted diagnostics and minimally invasive procedures.',
    icon: 'heart',
    image: 'https://picsum.photos/seed/cardiology/400/300',
  },
  {
    id: 'neurology',
    title: 'Neurology',
    description: 'Comprehensive brain and nervous system treatment with cutting-edge imaging.',
    icon: 'brain',
    image: 'https://picsum.photos/seed/neurology/400/300',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    description: 'Joint replacement, sports medicine, and rehabilitation programs.',
    icon: 'bone',
    image: 'https://picsum.photos/seed/orthopedics/400/300',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    description: 'Compassionate care for infants, children, and adolescents.',
    icon: 'baby',
    image: 'https://picsum.photos/seed/pediatrics/400/300',
  },
  {
    id: 'oncology',
    title: 'Oncology',
    description: 'Personalized cancer treatment plans with multidisciplinary teams.',
    icon: 'activity',
    image: 'https://picsum.photos/seed/oncology/400/300',
  },
  {
    id: 'dermatology',
    title: 'Dermatology',
    description: 'Skin health, cosmetic procedures, and advanced dermatological surgery.',
    icon: 'scan',
    image: 'https://picsum.photos/seed/dermatology/400/300',
  },
];

export const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    specialty: 'Chief of Cardiology',
    experience: '18 years',
    image: 'https://picsum.photos/seed/doctor1/400/500',
    rating: 4.9,
    patients: 3200,
    bio: 'Harvard-trained cardiologist specializing in preventive heart care and AI-guided treatment plans.',
  },
  {
    id: 2,
    name: 'Dr. James Chen',
    specialty: 'Neurologist',
    experience: '15 years',
    image: 'https://picsum.photos/seed/doctor2/400/500',
    rating: 4.8,
    patients: 2800,
    bio: 'Expert in stroke prevention and neurodegenerative disorders with 50+ published research papers.',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrician',
    experience: '12 years',
    image: 'https://picsum.photos/seed/doctor3/400/500',
    rating: 4.9,
    patients: 4100,
    bio: 'Dedicated to child wellness with a focus on developmental health and family-centered care.',
  },
  {
    id: 4,
    name: 'Dr. Michael Okonkwo',
    specialty: 'Orthopedic Surgeon',
    experience: '20 years',
    image: 'https://picsum.photos/seed/doctor4/400/500',
    rating: 4.7,
    patients: 2500,
    bio: 'Pioneer in robotic-assisted joint replacement with exceptional recovery outcomes.',
  },
  {
    id: 5,
    name: 'Dr. Lisa Park',
    specialty: 'Oncologist',
    experience: '14 years',
    image: 'https://picsum.photos/seed/doctor5/400/500',
    rating: 4.9,
    patients: 1900,
    bio: 'Leads our precision oncology program integrating genomics and immunotherapy.',
  },
  {
    id: 6,
    name: 'Dr. David Thompson',
    specialty: 'Dermatologist',
    experience: '10 years',
    image: 'https://picsum.photos/seed/doctor6/400/500',
    rating: 4.8,
    patients: 3600,
    bio: 'Specializes in melanoma detection and advanced cosmetic dermatology procedures.',
  },
];

export const aiFeatures = [
  {
    title: 'AI Appointment Scheduler',
    description:
      'Our neural network analyzes patient history, doctor availability, and urgency scores to recommend optimal appointment times with 94% acceptance rate.',
    icon: 'calendar',
  },
  {
    title: 'AI No-Show Prediction',
    description:
      'Machine learning models predict no-show probability up to 72 hours in advance, enabling proactive outreach and overbooking strategies.',
    icon: 'trending',
  },
  {
    title: 'Real-Time Slot Availability',
    description:
      'Live slot feeds update every 30 seconds. When cancellations occur, the system instantly recalculates and notifies waitlisted patients.',
    icon: 'zap',
  },
  {
    title: 'Automatic Waiting List Management',
    description:
      'Priority-scored waitlists automatically fill canceled slots based on medical urgency, proximity, and patient preferences.',
    icon: 'list',
  },
];

export const howItWorks = [
  {
    step: 1,
    title: 'Create Your Account',
    description: 'Register with email verification to secure your patient profile and medical preferences.',
  },
  {
    step: 2,
    title: 'Choose Department & Doctor',
    description: 'Browse specialties, view doctor profiles, and select your preferred healthcare provider.',
  },
  {
    step: 3,
    title: 'AI Recommends Best Slots',
    description: 'Our AI engine analyzes availability and suggests optimal times based on your schedule.',
  },
  {
    step: 4,
    title: 'Confirm & Get Reminders',
    description: 'Verify via email OTP, receive SMS reminders, and get instant updates if slots change.',
  },
];

export const whyChooseUs = [
  {
    title: 'Zero Manual Rebooking',
    description: 'Canceled slots are automatically reassigned — no phone calls or portal refreshes needed.',
    icon: 'refresh',
  },
  {
    title: 'Verified Patient Identity',
    description: 'Multi-step email and phone verification ensures secure, fraud-free appointment booking.',
    icon: 'shield',
  },
  {
    title: 'Transparent Wait Times',
    description: 'Real-time queue positions and estimated wait times keep you informed every step.',
    icon: 'clock',
  },
  {
    title: 'Insurance Integration',
    description: 'Instant eligibility checks with 50+ insurance partners before you confirm booking.',
    icon: 'credit-card',
  },
  {
    title: 'HIPAA Compliant',
    description: 'End-to-end encryption and audit trails protect your health information at all times.',
    icon: 'lock',
  },
  {
    title: 'Multilingual Support',
    description: 'Patient portal and AI assistant available in 12 languages for inclusive care access.',
    icon: 'globe',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Jennifer Walsh',
    role: 'Patient since 2022',
    image: 'https://picsum.photos/seed/patient1/100/100',
    quote:
      'When my original appointment was canceled, MediSlot AI automatically moved me to an earlier slot the same day. I didn\'t have to call anyone — it just worked.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Robert Kim',
    role: 'Cardiology Patient',
    image: 'https://picsum.photos/seed/patient2/100/100',
    quote:
      'The email verification and reminder system gave me confidence that my appointment was secure. The AI scheduler found a time that fit my work schedule perfectly.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Maria Santos',
    role: 'Pediatrics Parent',
    image: 'https://picsum.photos/seed/patient3/100/100',
    quote:
      'Booking my daughter\'s checkup took under two minutes. When a slot opened up from a cancellation, I got a notification and confirmed with one tap.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David O\'Brien',
    role: 'Orthopedics Patient',
    image: 'https://picsum.photos/seed/patient4/100/100',
    quote:
      'The waiting list feature is a game-changer. I was 4th in line and got an appointment within 48 hours when someone canceled. Outstanding technology.',
    rating: 5,
  },
];

export const hospitalStats = [
  { value: 200000, suffix: '+', label: 'Patients Served Annually' },
  { value: 30, suffix: '+', label: 'Medical Departments' },
  { value: 40, suffix: '%', label: 'Reduction in Wasted Slots' },
  { value: 99.2, suffix: '%', label: 'System Uptime' },
];

export const healthPackages = [
  {
    name: 'Essential Checkup',
    price: '$149',
    duration: '2 hours',
    features: ['Complete blood panel', 'BP & vitals check', 'Physician consultation', 'Digital health report'],
    popular: false,
  },
  {
    name: 'Executive Wellness',
    price: '$499',
    duration: 'Full day',
    features: [
      'Comprehensive diagnostics',
      'Cardiac screening',
      'Nutrition counseling',
      'AI health risk assessment',
      'Priority booking for 1 year',
    ],
    popular: true,
  },
  {
    name: 'Family Care Plan',
    price: '$899',
    duration: 'Annual',
    features: [
      'Coverage for up to 4 members',
      'Quarterly checkups',
      'Pediatric & adult care',
      'Telehealth consultations',
      'Emergency priority access',
    ],
    popular: false,
  },
];

export const departments = [
  'Emergency Medicine',
  'Internal Medicine',
  'Surgery',
  'Radiology',
  'Pathology',
  'Anesthesiology',
  'Psychiatry',
  'Obstetrics & Gynecology',
  'Urology',
  'Ophthalmology',
  'ENT',
  'Pulmonology',
];

export const blogPosts = [
  {
    id: 1,
    title: 'How AI Is Transforming Hospital Wait Times',
    excerpt: 'Discover how machine learning algorithms are reducing patient wait times by up to 35% across major healthcare systems.',
    image: 'https://picsum.photos/seed/blog1/600/400',
    date: 'June 18, 2026',
    category: 'Technology',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: '5 Tips for Managing Chronic Conditions',
    excerpt: 'Expert advice from our internal medicine team on maintaining health and staying on top of regular checkups.',
    image: 'https://picsum.photos/seed/blog2/600/400',
    date: 'June 12, 2026',
    category: 'Wellness',
    readTime: '7 min read',
  },
  {
    id: 3,
    title: 'Understanding Your Insurance Benefits',
    excerpt: 'A practical guide to navigating insurance coverage for specialist appointments and preventive care.',
    image: 'https://picsum.photos/seed/blog3/600/400',
    date: 'June 5, 2026',
    category: 'Insurance',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Heart Health: Prevention Starts Early',
    excerpt: 'Cardiologists share evidence-based strategies for maintaining cardiovascular health at every age.',
    image: 'https://picsum.photos/seed/blog4/600/400',
    date: 'May 28, 2026',
    category: 'Cardiology',
    readTime: '8 min read',
  },
];

export const faqItems = [
  {
    question: 'How does AI fill canceled appointment slots?',
    answer:
      'When a patient cancels, our AI engine instantly evaluates the open slot against our priority-scored waiting list. It considers medical urgency, patient proximity, insurance compatibility, and historical no-show probability to automatically offer the slot to the best-matched candidate via email and SMS.',
  },
  {
    question: 'Is email verification required to book?',
    answer:
      'Yes. All new patients must verify their email address via a one-time password (OTP) before confirming their first appointment. This prevents duplicate accounts, reduces no-shows, and ensures you receive critical appointment updates.',
  },
  {
    question: 'What happens if I miss my appointment?',
    answer:
      'Missed appointments are flagged in your patient profile. Our AI no-show prediction system may require a confirmation call for future bookings. You can rebook immediately through the patient dashboard or waiting list.',
  },
  {
    question: 'Can I join a waiting list for a fully booked doctor?',
    answer:
      'Absolutely. Select "Join Waiting List" during booking. You\'ll receive real-time notifications when slots open due to cancellations, with a 15-minute window to confirm before the slot passes to the next patient.',
  },
  {
    question: 'Do you accept my insurance?',
    answer:
      'We partner with 50+ insurance providers including Blue Cross, Aetna, UnitedHealthcare, and Cigna. Use our insurance checker on the booking page or contact our billing team for verification.',
  },
  {
    question: 'Is my health data secure?',
    answer:
      'MediSlot AI is fully HIPAA compliant. All data is encrypted in transit and at rest, with role-based access controls and comprehensive audit logging. We never share patient data with third parties without explicit consent.',
  },
];

export const insurancePartners = [
  'Blue Cross Blue Shield',
  'Aetna',
  'UnitedHealthcare',
  'Cigna',
  'Humana',
  'Kaiser Permanente',
  'Anthem',
  'Medicare',
];

export const careers = [
  {
    title: 'Senior ML Engineer — Scheduling',
    department: 'Engineering',
    type: 'Full-time',
    location: 'Boston, MA',
  },
  {
    title: 'Registered Nurse — Emergency',
    department: 'Clinical',
    type: 'Full-time',
    location: 'Boston, MA',
  },
  {
    title: 'Patient Experience Coordinator',
    department: 'Operations',
    type: 'Full-time',
    location: 'Remote/Hybrid',
  },
  {
    title: 'Healthcare Data Analyst',
    department: 'Analytics',
    type: 'Full-time',
    location: 'Boston, MA',
  },
];

export const dashboardAppointments = [
  {
    id: 'APT-2847',
    doctor: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    date: '2026-07-02',
    time: '10:30 AM',
    status: 'confirmed',
  },
  {
    id: 'APT-2812',
    doctor: 'Dr. James Chen',
    department: 'Neurology',
    date: '2026-06-15',
    time: '2:00 PM',
    status: 'completed',
  },
  {
    id: 'APT-2798',
    doctor: 'Dr. Emily Rodriguez',
    department: 'Pediatrics',
    date: '2026-05-20',
    time: '9:00 AM',
    status: 'completed',
  },
];

export const notifications = [
  {
    id: 1,
    type: 'slot',
    message: 'A cardiology slot opened for July 1 at 3:00 PM. Confirm within 15 minutes.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'reminder',
    message: 'Reminder: Your appointment with Dr. Sarah Mitchell is in 2 days.',
    time: '1 day ago',
    read: false,
  },
  {
    id: 3,
    type: 'verification',
    message: 'Email verified successfully. Your account is now fully activated.',
    time: '3 days ago',
    read: true,
  },
  {
    id: 4,
    type: 'waitlist',
    message: 'You moved to position #2 on the neurology waiting list.',
    time: '5 days ago',
    read: true,
  },
];

export const timeSlots = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
];
