import {
    BrowserRouter,
    Routes,
    Route,
    Outlet,
    Navigate,
    useLocation
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import FindHealthcare from './pages/FindHealthcare';
import Services from './pages/Services';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import Register from './pages/Register';

import PatientLayout from './layouts/PatientLayout';
import PatientDashboard from './pages/patient/PatientDashboard';
import Appointments from './pages/patient/Appointments';
import BookAppointment from './pages/patient/BookAppointment';
import HealthJournal from './pages/patient/HealthJournal';
import MaternalCare from './pages/patient/MaternalCare';
import MyProfile from './pages/patient/MyProfile';
import Settings from './pages/patient/Settings';
import PatientFile from './pages/patient/PatientFile';

import './App.css';

function PublicLayout() {
    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to content
            </a>

            <Navbar />

            <main id="main-content">
                <Outlet />
            </main>

            <Footer />
        </>
    );
}

// Protect patient pages
function ProtectedRoute() {
    const location = useLocation();
    const token = localStorage.getItem('caresphere_token');

    if (!token) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* PUBLIC PAGES */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route
                        path="/find-healthcare"
                        element={<FindHealthcare />}
                    />
                    <Route
                        path="/role-selection"
                        element={<RoleSelection />}
                    />
                </Route>

                {/* AUTHENTICATION */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* PROTECTED PATIENT PAGES */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/patient" element={<PatientLayout />}>
                        <Route
                            index
                            element={<Navigate to="dashboard" replace />}
                        />

                        <Route
                            path="dashboard"
                            element={<PatientDashboard />}
                        />

                        <Route
                            path="appointments"
                            element={<Appointments />}
                        />

                        <Route
                            path="book-appointment"
                            element={<BookAppointment />}
                        />

                        <Route
                            path="journal"
                            element={<HealthJournal />}
                        />

                        <Route
                            path="maternal-care"
                            element={<MaternalCare />}
                        />

                        <Route
                            path="find-healthcare"
                            element={<FindHealthcare />}
                        />

                        <Route
                            path="profile"
                            element={<MyProfile />}
                        />

                        <Route path="file"
                               element={<PatientFile />} 
                        />

                        <Route
                            path="settings"
                            element={<Settings />}
                        />
                    </Route>
                </Route>

                {/* 404 PAGE */}
                <Route
                    path="*"
                    element={<h1>404 - Page Not Found</h1>}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;