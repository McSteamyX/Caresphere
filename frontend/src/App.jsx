import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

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

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/find-healthcare" element={<FindHealthcare />} />
                    <Route path="/role-selection" element={<RoleSelection />} />
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;