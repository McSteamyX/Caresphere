import { useState } from 'react';
import { Link } from 'react-router-dom';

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
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/find-healthcare">Find Healthcare</Link>
                    <Link to="/contact">Contact</Link>

                    <Link to="/login" className="nav-login">
                        Log In
                    </Link>

                    <Link to="/role-selection" className="button button-small">
                        Get Started
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </nav>

            </div>
        </header>
    );
}

export default Navbar;