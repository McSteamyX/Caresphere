import { Link } from 'react-router-dom';

function PatientDashboard() {
    return (
        <div className="patient-dashboard">

            {/* PAGE HEADER */}
            <header className="dashboard-header">
                <div>
                    <span className="dashboard-eyebrow">PATIENT PORTAL</span>
                    <h1>Welcome back, Shanaya!</h1>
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
                        <div className="dashboard-avatar">S</div>
                        <div>
                            <strong>Shanaya</strong>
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
                            <h3>02</h3>
                            <p>Scheduled visits</p>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="overview-icon peach-icon">
                            <i className="fa-solid fa-clipboard-check"></i>
                        </div>
                        <div>
                            <span>Completed Visits</span>
                            <h3>08</h3>
                            <p>Past appointments</p>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="overview-icon lavender-icon">
                            <i className="fa-solid fa-file-medical"></i>
                        </div>
                        <div>
                            <span>Health Records</span>
                            <h3>05</h3>
                            <p>Saved records</p>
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

                    <div className="appointment-card">
                        <div className="appointment-date">
                            <span>JAN</span>
                            <strong>12</strong>
                        </div>

                        <div className="appointment-details">
                            <h3>General Consultation</h3>
                            <p><i className="fa-solid fa-user-doctor"></i> Dr. Healthcare Provider</p>
                            <p><i className="fa-regular fa-clock"></i> 10:00 AM</p>
                            <span className="appointment-status">Scheduled</span>
                        </div>
                    </div>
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

                <div className="activity-item">
                    <div className="activity-icon">
                        <i className="fa-solid fa-calendar-check"></i>
                    </div>
                    <div>
                        <strong>Appointment scheduled</strong>
                        <p>General Consultation</p>
                    </div>
                    <span>Recently</span>
                </div>

                <div className="activity-item">
                    <div className="activity-icon">
                        <i className="fa-solid fa-file-medical"></i>
                    </div>
                    <div>
                        <strong>Health journal updated</strong>
                        <p>Your health information was updated.</p>
                    </div>
                    <span>Recently</span>
                </div>
            </section>

        </div>
    );
}

export default PatientDashboard;