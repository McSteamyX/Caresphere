function Home() {
    return (
        <>
            {/* HERO SECTION */}
            <section className="hero home-hero">
                <div className="container hero-grid">

                    <div className="hero-copy">
                        <span className="eyebrow">
                            <i className="fa-solid fa-wand-magic-sparkles"></i>
                            A clearer way to care
                        </span>

                        <h1>
                            Healthcare that <span>moves with you.</span>
                        </h1>

                        <p className="lead">
                            Your health journey deserves to feel simple. Discover care,
                            manage your health, and find the support you need — all in one place.
                        </p>

                        <div className="hero-actions">
                            <a className="button" href="/services">
                                Explore CareSphere
                                <i className="fa-solid fa-arrow-right"></i>
                            </a>

                            <a className="button button-outline" href="/find-healthcare">
                                <i className="fa-solid fa-location-dot"></i>
                                Find healthcare
                            </a>
                        </div>

                        <div className="hero-proof">
                            <span className="proof-icon">
                                <i className="fa-solid fa-heart"></i>
                            </span>

                            <span>
                                Thoughtfully designed for <strong>every stage of life</strong>
                            </span>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div
                            className="hero-photo"
                            role="img"
                            aria-label="Doctor speaking with a patient in a bright clinic"
                        ></div>

                        <div className="photo-shape"></div>

                        <div className="floating-card care-card">
                            <span className="mini-icon">
                                <i className="fa-solid fa-user-doctor"></i>
                            </span>

                            <span>
                                <strong>Care, connected</strong>
                                <small>Right there when you need it</small>
                            </span>

                            <i className="fa-solid fa-circle-check check"></i>
                        </div>

                        <div className="image-caption">
                            <span className="caption-dot"></span>
                            Here for your health, every day
                        </div>
                    </div>

                </div>
            </section>

            {/* TRUST STRIP */}
            <section className="trust-strip">
                <div className="container trust-inner">
                    <span>One platform, more ways to feel supported</span>
                    <i className="fa-solid fa-heart-pulse"></i>
                    <i className="fa-solid fa-hospital"></i>
                    <i className="fa-solid fa-baby"></i>
                    <i className="fa-solid fa-file-medical"></i>
                    <i className="fa-solid fa-hand-holding-heart"></i>
                </div>
            </section>

            {/* INTRODUCTION SECTION */}
            <section className="section intro-section">
                <div className="container intro-grid">

                    <div>
                        <span className="eyebrow">WELCOME TO CARESPHERE</span>

                        <h2>
                            Good health starts with <span>feeling supported.</span>
                        </h2>
                    </div>

                    <div>
                        <p className="section-lead">
                            Finding the right care can feel complicated. CareSphere brings helpful
                            tools and health information together, so you can take your next step
                            with confidence.
                        </p>

                        <a className="text-link" href="/about">
                            Get to know us
                            <i className="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>

                </div>
            </section>

            {/* SERVICES PREVIEW */}
            <section className="section services-preview">
                <div className="container">

                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">CARE THAT FITS YOUR LIFE</span>

                            <h2>
                                Support for your whole <span>health journey.</span>
                            </h2>
                        </div>

                        <a className="text-link desktop-link" href="/services">
                            See all services
                            <i className="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>

                    <div className="card-grid three">

                        <a className="service-card" href="/services">
                            <span className="icon-tile">
                                <i className="fa-solid fa-calendar-check"></i>
                            </span>

                            <h3>Appointments</h3>

                            <p>
                                Keep track of appointments and make planning your care a little
                                easier.
                            </p>

                            <span className="card-arrow">
                                <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </a>

                        <a className="service-card" href="/find-healthcare">
                            <span className="icon-tile mint">
                                <i className="fa-solid fa-hospital"></i>
                            </span>

                            <h3>Find healthcare</h3>

                            <p>
                                Explore the kinds of healthcare facilities and services available near
                                you.
                            </p>

                            <span className="card-arrow">
                                <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </a>

                        <a className="service-card" href="/services">
                            <span className="icon-tile peach">
                                <i className="fa-solid fa-person-pregnant"></i>
                            </span>

                            <h3>Family wellbeing</h3>

                            <p>
                                Discover resources designed to support maternal, child, and family
                                health.
                            </p>

                            <span className="card-arrow">
                                <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </a>

                    </div>

                    <a className="text-link mobile-link" href="/services">
                        See all services
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>

                </div>
            </section>

            {/* INCLUSION SECTION */}
            <section className="section inclusion-section">
                <div className="container inclusion-grid">

                    <div className="inclusion-visual">
                        <div
                            className="inclusion-photo"
                            role="img"
                            aria-label="Healthcare professional offering compassionate care"
                        ></div>

                        <div className="inclusion-stamp">
                            <i className="fa-solid fa-hands-holding-circle"></i>
                            <span>
                                Care for
                                <br />
                                everybody
                            </span>
                        </div>
                    </div>

                    <div className="inclusion-copy">
                        <span className="eyebrow">HEALTHCARE WITHOUT BARRIERS</span>

                        <h2>
                            Care should feel <span>within reach.</span>
                        </h2>

                        <p>
                            Everyone deserves to understand their options and feel welcome asking
                            for support. We’re building CareSphere around accessibility, dignity,
                            and the diversity of the people we serve.
                        </p>

                        <ul className="check-list">
                            <li>
                                <i className="fa-solid fa-circle-check"></i>
                                Clear, easy-to-use information
                            </li>

                            <li>
                                <i className="fa-solid fa-circle-check"></i>
                                Designed for different needs and life stages
                            </li>

                            <li>
                                <i className="fa-solid fa-circle-check"></i>
                                A Kenya-first perspective
                            </li>
                        </ul>

                        <a className="text-link" href="/about">
                            Our approach to care
                            <i className="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>

                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="cta-section">
                <div className="container cta-inner">

                    <div>
                        <span className="eyebrow light-eyebrow">
                            YOUR NEXT STEP STARTS HERE
                        </span>

                        <h2>
                            A little more clarity.
                            <br />
                            A lot more confidence.
                        </h2>

                        <p>
                            Explore the ways CareSphere can support your health journey.
                        </p>
                    </div>

                    <a className="button button-white" href="/services">
                        Discover CareSphere
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>

                    <span className="cta-decoration">
                        <i className="fa-solid fa-heart-pulse"></i>
                    </span>

                </div>
            </section>
        </>
    );
}

export default Home;