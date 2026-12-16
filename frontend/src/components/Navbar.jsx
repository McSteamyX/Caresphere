import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="container nav-wrap">

                <Link className="brand" to="/" aria-label="CareSphere home">
                    <span className="brand-mark">
                        <i className="fa-solid fa-heart-pulse"></i>
                    </span>

                    <span className="brand-text">
                        <span className="brand-name">
                            Care<span className="brand-accent">Sphere</span>
                        </span>
                        <span className="brand-tagline">
                            Better Health. Brighter Futures.
                        </span>
                    </span>
                </Link>

                <button
                    className="menu-toggle"
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="primary-nav"
                    aria-label="Toggle navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav
                    className={`nav-links ${menuOpen ? 'show' : ''}`}
                    id="primary-nav"
                    aria-label="Main navigation"
                >
                    <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
                    <NavLink to="/services" onClick={() => setMenuOpen(false)}>Services</NavLink>
                    <NavLink to="/find-healthcare" onClick={() => setMenuOpen(false)}>Find Healthcare</NavLink>
                    <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

                    <NavLink to="/login" className="nav-login" onClick={() => setMenuOpen(false)}>
                        Log In
                    </NavLink>

                    <Link to="/role-selection" className="button button-small" onClick={() => setMenuOpen(false)}>
                        Get Started
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </nav>

            </div>
        </header>
    );
}

export default Navbar;
