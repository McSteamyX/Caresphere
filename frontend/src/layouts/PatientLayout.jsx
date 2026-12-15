import { NavLink, Link, Outlet } from 'react-router-dom';

function PatientLayout() {
    return (
        <div className="patient-layout">

            <aside className="patient-sidebar">

                {/* BRAND */}
                <div className="patient-sidebar-brand">
                    <Link to="/" className="patient-brand">
                        <i className="fa-solid fa-heart-pulse"></i>
                        <span>CareSphere</span>
                    </Link>

                    <p>Better Health. Brighter Futures.</p>
                </div>

                {/* SIDEBAR MENU */}
                <nav className="patient-sidebar-menu" aria-label="Patient navigation">

                    <span className="sidebar-label">MENU</span>

                    <NavLink
                        to="/patient/dashboard"
                        end
                        className="patient-nav-link"
                    >
                        <i className="fa-solid fa-house"></i>
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/patient/appointments" className="patient-nav-link">
                        <i className="fa-solid fa-calendar-check"></i>
                        <span>Appointments</span>
                    </NavLink>

                    <NavLink to="/patient/journal" className="patient-nav-link">
                        <i className="fa-solid fa-book-medical"></i>
                        <span>Health Journal</span>
                    </NavLink>

                    <NavLink to="/patient/maternal-care" className="patient-nav-link">
                        <i className="fa-solid fa-baby"></i>
                        <span>Maternal & Child Care</span>
                    </NavLink>

                    <NavLink to="/patient/find-healthcare" className="patient-nav-link">
                        <i className="fa-solid fa-hospital"></i>
                        <span>Find Healthcare</span>
                    </NavLink>

                    <span className="sidebar-label sidebar-label-bottom">
                        ACCOUNT
                    </span>

                    <NavLink to="/patient/profile" className="patient-nav-link">
                        <i className="fa-solid fa-user"></i>
                        <span>My Profile</span>
                    </NavLink>

                    <NavLink to="/patient/settings" className="patient-nav-link">
                        <i className="fa-solid fa-gear"></i>
                        <span>Settings</span>
                    </NavLink>

                </nav>

                {/* LOG OUT */}
                <div className="patient-sidebar-bottom">
                    <Link to="/login" className="patient-logout">
                        <i className="fa-solid fa-right-from-bracket"></i>
                        <span>Log Out</span>
                    </Link>
                </div>

            </aside>

            <main className="patient-main">
                <Outlet />
            </main>

        </div>
    );
}

export default PatientLayout;