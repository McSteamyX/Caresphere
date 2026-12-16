import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function PatientDashboard() {
    const [user, setUser] = useState({});
    const [appointments, setAppointments] = useState([]);
    const [records, setRecords] = useState([]);
    const [journalEntries, setJournalEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const savedUser = localStorage.getItem('caresphere_user');

        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch {
                localStorage.removeItem('caresphere_user');
            }
        }

        const fetchDashboardData = async () => {
            try {
                setError('');

                const [appointmentData, recordData, journalData] =
                    await Promise.all([
                        apiRequest('appointments/'),
                        apiRequest('medical-records/'),
                        apiRequest('journal/'),
                    ]);

                setAppointments(appointmentData);
                setRecords(recordData);
                setJournalEntries(journalData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const firstName = user.first_name || 'Patient';
    const initial = firstName.charAt(0).toUpperCase();
    const welcomeType = localStorage.getItem('caresphere_welcome_type');

    const today = new Date().toLocaleDateString('en-CA');

    const upcomingAppointments = appointments
        .filter((appointment) =>
            appointment.appointment_date >= today &&
            ['pending', 'confirmed'].includes(appointment.status)
        )
        .sort((a, b) =>
            `${a.appointment_date} ${a.appointment_time}`.localeCompare(
                `${b.appointment_date} ${b.appointment_time}`
            )
        );

    const completedAppointments = appointments.filter(
        (appointment) => appointment.status === 'completed'
    );

    const nextAppointment = upcomingAppointments[0];

    const recentActivity = [
        ...appointments.map((appointment) => ({
            id: `appointment-${appointment.id}`,
            type: 'appointment',
            title: 'Appointment activity',
            description: appointment.reason || 'Appointment',
            date: appointment.created_at,
        })),
        ...journalEntries.map((entry) => ({
            id: `journal-${entry.id}`,
            type: 'journal',
            title: 'Health journal updated',
            description: entry.title,
            date: entry.created_at,
        })),
    ]
        .sort((a, b) =>
            new Date(b.date || 0) - new Date(a.date || 0)
        )
        .slice(0, 5);

    const formatDate = (date) => {
        if (!date) return 'Date unavailable';

        return new Date(`${date}T00:00:00`).toLocaleDateString(
            'en-KE',
            {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }
        );
    };

    const formatTime = (time) => {
        if (!time) return 'Time unavailable';

        const [hours, minutes] = time.split(':');

        return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString(
            'en-KE',
            {
                hour: 'numeric',
                minute: '2-digit',
            }
        );
    };

    const formatActivityDate = (date) => {
        if (!date) return 'Recently';

        return new Date(date).toLocaleDateString('en-KE', {
            day: 'numeric',
            month: 'short',
        });
    };

    return (
        <div className="patient-dashboard">

            {/* PAGE HEADER */}
            <header className="dashboard-header">
                <div>
                    <span className="dashboard-eyebrow">PATIENT PORTAL</span>
                    <h1>
                        {welcomeType === 'new' ? 'Welcome' : 'Welcome back'}, {firstName}!
                    </h1>
                    <p>Here's an overview of your healthcare journey.</p>
                </div>

                <div className="dashboard-header-actions">
                    <Link
                        to="/patient/settings"
                        className="dashboard-icon-button"
                        aria-label="Notification settings"
                        title="Notification settings"
                    >
                        <i className="fa-regular fa-bell"></i>
                        <span className="notification-dot"></span>
                    </Link>

                    <div className="dashboard-user">
                        <div className="dashboard-avatar">{initial}</div>
                        <div>
                            <strong>{firstName}</strong>
                            <span>Patient</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* WELCOME BANNER */}
            <section className="dashboard-welcome">
                <div>
                    <span>YOUR HEALTH, YOUR PRIORITY</span>
                    <h2>Taking care of yourself starts here.</h2>
                    <p>
                        Manage your healthcare, keep track of appointments
                        and stay informed about your wellbeing.
                    </p>
                    <Link to="/patient/appointments" className="welcome-button">
                        View Appointments
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>

                <div className="welcome-icon">
                    <i className="fa-solid fa-heart-pulse"></i>
                </div>
            </section>

            {error && (
                <div className="error-message dashboard-alert" role="alert">
                    Could not load all dashboard information: {error}
                </div>
            )}

            {/* OVERVIEW CARDS */}
            <section className="dashboard-overview">
                <div className="dashboard-section-heading">
                    <div>
                        <h2>Your Overview</h2>
                        <p>A quick look at your healthcare activity.</p>
                    </div>
                </div>

                <div className="overview-grid">

                    <div className="overview-card">
                        <div className="overview-icon teal-icon">
                            <i className="fa-solid fa-calendar-check"></i>
                        </div>
                        <div>
                            <span>Upcoming Appointments</span>
                            <h3>{loading ? '...' : upcomingAppointments.length}</h3>
                            <p>Scheduled visits</p>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="overview-icon peach-icon">
                            <i className="fa-solid fa-clipboard-check"></i>
                        </div>
                        <div>
                            <span>Completed Visits</span>
                            <h3>{loading ? '...' : completedAppointments.length}</h3>
                            <p>Completed appointments</p>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="overview-icon lavender-icon">
                            <i className="fa-solid fa-file-medical"></i>
                        </div>
                        <div>
                            <span>Health Records</span>
                            <h3>{loading ? '...' : records.length}</h3>
                            <p>Saved medical records</p>
                        </div>
                    </div>

                </div>
            </section>

            {/* LOWER DASHBOARD */}
            <div className="dashboard-content-grid">

                {/* UPCOMING APPOINTMENT */}
                <section className="dashboard-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Upcoming Appointment</h2>
                            <p>Your next scheduled visit.</p>
                        </div>
                        <Link to="/patient/appointments">View all</Link>
                    </div>

                    {loading ? (
                        <div className="loading-state" role="status">
                            <span className="loading-spinner" aria-hidden="true"></span>
                            Loading appointment...
                        </div>
                    ) : nextAppointment ? (
                        <div className="appointment-card">
                            <div className="appointment-date">
                                <span>
                                    {new Date(
                                        `${nextAppointment.appointment_date}T00:00:00`
                                    ).toLocaleDateString('en-KE', {
                                        month: 'short',
                                    }).toUpperCase()}
                                </span>
                                <strong>
                                    {nextAppointment.appointment_date.split('-')[2]}
                                </strong>
                            </div>

                            <div className="appointment-details">
                                <h3>{nextAppointment.reason || 'Appointment'}</h3>

                                <p>
                                    <i className="fa-regular fa-calendar"></i>
                                    {' '}{formatDate(nextAppointment.appointment_date)}
                                </p>

                                <p>
                                    <i className="fa-regular fa-clock"></i>
                                    {' '}{formatTime(nextAppointment.appointment_time)}
                                </p>

                                <span className="appointment-status">
                                    {nextAppointment.status}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="empty-appointments">
                            <i className="fa-solid fa-calendar-check"></i>
                            <h3>No upcoming appointments</h3>
                            <p>Your next appointment will appear here.</p>
                            <Link to="/patient/book-appointment" className="button">
                                Book an Appointment
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                        </div>
                    )}
                </section>

                {/* QUICK ACTIONS */}
                <section className="dashboard-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Quick Actions</h2>
                            <p>What would you like to do?</p>
                        </div>
                    </div>

                    <div className="quick-actions">

                        <Link to="/patient/book-appointment" className="quick-action">
                            <i className="fa-solid fa-calendar-plus"></i>
                            <span>Book an Appointment</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                        <Link to="/patient/journal" className="quick-action">
                            <i className="fa-solid fa-book-medical"></i>
                            <span>Update Health Journal</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                        <Link to="/patient/find-healthcare" className="quick-action">
                            <i className="fa-solid fa-hospital"></i>
                            <span>Find Healthcare</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>
                </section>

            </div>

            {/* RECENT ACTIVITY */}
            <section className="dashboard-panel recent-activity">
                <div className="panel-heading">
                    <div>
                        <h2>Recent Activity</h2>
                        <p>Your latest healthcare updates.</p>
                    </div>
                    <Link to="/patient/journal">View journal</Link>
                </div>

                {loading ? (
                    <p>Loading recent activity...</p>
                ) : recentActivity.length === 0 ? (
                    <div className="empty-appointments">
                        <i className="fa-solid fa-clock"></i>
                        <h3>No recent activity</h3>
                        <p>Your healthcare updates will appear here.</p>
                    </div>
                ) : (
                    recentActivity.map((activity) => (
                        <div className="activity-item" key={activity.id}>
                            <div className="activity-icon">
                                <i className={
                                    activity.type === 'appointment'
                                        ? 'fa-solid fa-calendar-check'
                                        : 'fa-solid fa-book-medical'
                                }></i>
                            </div>

                            <div>
                                <strong>{activity.title}</strong>
                                <p>{activity.description}</p>
                            </div>

                            <span>{formatActivityDate(activity.date)}</span>
                        </div>
                    ))
                )}
            </section>

        </div>
    );
}

export default PatientDashboard;
