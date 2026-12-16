import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';

function PatientLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('caresphere_token');
        localStorage.removeItem('caresphere_user');
        localStorage.removeItem('caresphere_welcome_type');

        navigate('/login', { replace: true });
    };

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
                <nav
                    className="patient-sidebar-menu"
                    aria-label="Patient navigation"
                >
                    <span className="sidebar-label">MENU</span>

                    <NavLink
                        to="/patient/dashboard"
                        end
                        className="patient-nav-link"
                        title="Dashboard"
                    >
                        <i className="fa-solid fa-house"></i>
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/patient/appointments"
                        className="patient-nav-link"
                        title="Appointments"
                    >
                        <i className="fa-solid fa-calendar-check"></i>
                        <span>Appointments</span>
                    </NavLink>

                    <NavLink
                        to="/patient/journal"
                        className="patient-nav-link"
                        title="Health Journal"
                    >
                        <i className="fa-solid fa-book-medical"></i>
                        <span>Health Journal</span>
                    </NavLink>

                    <NavLink
                        to="/patient/file"
                        className="patient-nav-link"
                        title="My Patient File"
                    >
                        <i className="fa-solid fa-folder-open"></i>
                        <span>My Patient File</span>
                    </NavLink>

                    <NavLink
                        to="/patient/maternal-care"
                        className="patient-nav-link"
                        title="Maternal and Child Care"
                    >
                        <i className="fa-solid fa-baby"></i>
                        <span>Maternal & Child Care</span>
                    </NavLink>

                    <NavLink
                        to="/patient/find-healthcare"
                        className="patient-nav-link"
                        title="Find Healthcare"
                    >
                        <i className="fa-solid fa-hospital"></i>
                        <span>Find Healthcare</span>
                    </NavLink>

                    <span className="sidebar-label sidebar-label-bottom">
                        ACCOUNT
                    </span>

                    <NavLink
                        to="/patient/profile"
                        className="patient-nav-link"
                        title="My Profile"
                    >
                        <i className="fa-solid fa-user"></i>
                        <span>My Profile</span>
                    </NavLink>

                    <NavLink
                        to="/patient/settings"
                        className="patient-nav-link"
                        title="Settings"
                    >
                        <i className="fa-solid fa-gear"></i>
                        <span>Settings</span>
                    </NavLink>

                </nav>

                {/* LOG OUT */}
                <div className="patient-sidebar-bottom">
                    <button
                        type="button"
                        className="patient-logout"
                        onClick={handleLogout}
                    >
                        <i className="fa-solid fa-right-from-bracket"></i>
                        <span>Log Out</span>
                    </button>
                </div>

            </aside>

            <main className="patient-main">
                <Outlet />
            </main>

        </div>
    );
}

export default PatientLayout;
