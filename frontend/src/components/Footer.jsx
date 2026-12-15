function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-main">

                {/* Brand information */}
                <div className="footer-brand">
                    <h2>CareSphere</h2>
                    <p>
                        Better Health. Brighter Futures.
                    </p>
                    <p>
                        Connecting communities to accessible,
                        inclusive and reliable healthcare.
                    </p>
                </div>

                {/* Explore links */}
                <div>
                    <h3>Explore</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/services">Our Services</a></li>
                        <li><a href="/find-healthcare">Find Healthcare</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                {/* Contact information */}
                <div>
                    <h3>Get in Touch</h3>
                    <p>Kenya</p>
                    <p>Healthcare for every community.</p>
                </div>

                {/* Footer note */}
                <div className="footer-note">
                    <span class="footer-icon"><i class="fa-solid fa-shield-heart"></i></span><strong>Care that includes everyone.</strong>
                    <p>Designed with the needs of communities across Kenya in mind.</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    &copy; {new Date().getFullYear()} CareSphere.
                    All rights reserved.
                </p>
                <p>Built for a healthier tomorrow.</p>
            </div>
        </footer>
    );
}

export default Footer;