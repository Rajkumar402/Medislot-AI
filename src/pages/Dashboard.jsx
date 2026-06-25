import { useEffect, useState } from 'react';
import { Calendar, Bell, Clock, CheckCircle, AlertCircle, RefreshCw, Loader2 } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';
import { appointmentsApi } from '../services/api';
import styles from './Dashboard.module.css';

const statusStyles = {
  confirmed: styles.confirmed,
  completed: styles.completed,
  canceled: styles.canceled,
};

const notifIcons = {
  slot: RefreshCw,
  reminder: Clock,
  verification: CheckCircle,
  waitlist: AlertCircle,
};

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([appointmentsApi.list(), appointmentsApi.notifications()])
      .then(([apptData, notifData]) => {
        setAppointments(apptData.appointments);
        setNotifications(notifData.notifications);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const upcoming = appointments.filter((a) => a.status === 'confirmed').length;
  const completed = appointments.filter((a) => a.status === 'completed').length;
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <>
      <SEO title="Patient Dashboard" description="Manage your MediSlot AI appointments and notifications." />

      <PageHero
        title="Patient Dashboard"
        subtitle="Manage appointments, history, and notifications"
        background="https://picsum.photos/seed/dashboard-hero/1920/400"
      />

      {error && (
        <div className="container" style={{ paddingTop: '1rem' }}>
          <p className={styles.errorMsg} role="alert">{error}</p>
        </div>
      )}

      <section className="section" aria-labelledby="overview-title">
        <div className="container">
          <ScrollReveal>
            <div className={styles.overview}>
              <article className={styles.overviewCard}>
                <Calendar size={24} aria-hidden="true" />
                <div>
                  <span className={styles.overviewNum}>{upcoming}</span>
                  <span className={styles.overviewLabel}>Upcoming Appointments</span>
                </div>
              </article>
              <article className={styles.overviewCard}>
                <CheckCircle size={24} aria-hidden="true" />
                <div>
                  <span className={styles.overviewNum}>{completed}</span>
                  <span className={styles.overviewLabel}>Completed Visits</span>
                </div>
              </article>
              <article className={styles.overviewCard}>
                <Bell size={24} aria-hidden="true" />
                <div>
                  <span className={styles.overviewNum}>{unread}</span>
                  <span className={styles.overviewLabel}>Unread Notifications</span>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section sectionAlt" aria-labelledby="appointments-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Appointment History" subtitle="Your recent and upcoming medical visits" align="left" />
          </ScrollReveal>
          {loading ? (
            <p className={styles.loading}><Loader2 size={20} className={styles.spin} aria-hidden="true" /> Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <p className={styles.empty}>No appointments yet. <a href="/book">Book your first visit</a>.</p>
          ) : (
            <ScrollReveal delay={100}>
              <div className={styles.tableWrap}>
                <table className={styles.table} aria-label="Appointment history">
                  <thead>
                    <tr>
                      <th scope="col">Reference</th>
                      <th scope="col">Doctor</th>
                      <th scope="col">Department</th>
                      <th scope="col">Date</th>
                      <th scope="col">Time</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((apt) => (
                      <tr key={apt.id}>
                        <td>{apt.id}</td>
                        <td>{apt.doctor}</td>
                        <td>{apt.department}</td>
                        <td>{apt.date}</td>
                        <td>{apt.time}</td>
                        <td>
                          <span className={`${styles.status} ${statusStyles[apt.status] || ''}`}>{apt.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="notifications-title">
        <div className="container">
          <ScrollReveal>
            <SectionHeader title="Notifications Center" subtitle="Real-time updates on slots, reminders, and waitlist changes" align="left" />
          </ScrollReveal>
          {loading ? (
            <p className={styles.loading}>Loading notifications...</p>
          ) : notifications.length === 0 ? (
            <p className={styles.empty}>No notifications yet.</p>
          ) : (
            <div className={styles.notifications}>
              {notifications.map((notif, i) => {
                const Icon = notifIcons[notif.type] || Bell;
                return (
                  <ScrollReveal key={notif.id} delay={i * 80}>
                    <article className={`${styles.notifCard} ${notif.read ? styles.read : styles.unread}`}>
                      <div className={styles.notifIcon}><Icon size={20} aria-hidden="true" /></div>
                      <div className={styles.notifBody}>
                        <p>{notif.message}</p>
                        <time className={styles.notifTime}>{notif.time}</time>
                      </div>
                      {!notif.read && <span className={styles.unreadDot} aria-label="Unread" />}
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
