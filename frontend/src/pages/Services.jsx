function Services() {
    return (
        <>
            <section className="page-intro">
                <div className="container narrow center">
                    <span className="eyebrow">
                        HOW WE CAN SUPPORT YOU
                    </span>

                    <h1>
                        More support for <span>every step.</span>
                    </h1>

                    <p className="lead">
                        Explore the tools and resources CareSphere is being
                        designed to bring together for your health journey.
                    </p>
                </div>
            </section>

            <section className="section services-page">
                <div className="container card-grid three">

                    <article className="service-card">
                        <span className="icon-tile">
                            <i className="fa-solid fa-heart-pulse"></i>
                        </span>
                        <h3>Personal Health Management</h3>
                        <p>
                            Tools to help you keep your health needs and next
                            steps organized in one place.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile mint">
                            <i className="fa-solid fa-calendar-check"></i>
                        </span>
                        <h3>Appointment Management</h3>
                        <p>
                            Keep track of upcoming care and make it easier
                            to stay on top of appointments.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile peach">
                            <i className="fa-solid fa-person-pregnant"></i>
                        </span>
                        <h3>Maternal &amp; Child Healthcare</h3>
                        <p>
                            Explore helpful resources for pregnancy, early
                            childhood, and family wellbeing.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile lavender">
                            <i className="fa-solid fa-hospital"></i>
                        </span>
                        <h3>Healthcare Facility Discovery</h3>
                        <p>
                            A starting point for discovering types of
                            healthcare facilities and services.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile mint">
                            <i className="fa-solid fa-file-medical"></i>
                        </span>
                        <h3>Health Records &amp; Monitoring</h3>
                        <p>
                            Ideas for keeping useful health information
                            together to support your care.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile">
                            <i className="fa-solid fa-book-medical"></i>
                        </span>
                        <h3>Health Education &amp; Resources</h3>
                        <p>
                            Accessible information to help you ask questions
                            and make informed choices.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                    <article className="service-card">
                        <span className="icon-tile peach">
                            <i className="fa-solid fa-truck-medical"></i>
                        </span>
                        <h3>Emergency Assistance</h3>
                        <p>
                            Future guidance to help people understand where
                            to seek urgent support.
                        </p>
                        <span className="planned-label">PLANNED FEATURE</span>
                    </article>

                </div>
            </section>

            <section className="cta-section">
                <div className="container cta-inner">
                    <div>
                        <span className="eyebrow light-eyebrow">
                            HAVE A QUESTION?
                        </span>

                        <h2>
                            We’d love to hear
                            <br />
                            what matters to you.
                        </h2>
                    </div>

                    <a className="button button-white" href="/contact">
                        Talk to our team
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </section>
        </>
    );
}

export default Services;