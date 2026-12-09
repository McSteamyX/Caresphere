function About() {
    return (
        <>
            {/* PAGE HERO */}
            <section className="page-hero">
                <div className="container page-hero-grid">

                    <div>
                        <span className="eyebrow">ABOUT CARESPHERE</span>

                        <h1>
                            A healthier journey begins with <span>being understood.</span>
                        </h1>

                        <p className="lead">
                            We’re creating a more connected, approachable way for people
                            across Kenya to navigate their health and find support.
                        </p>
                    </div>

                    <div
                        className="page-hero-photo about-photo"
                        role="img"
                        aria-label="Healthcare worker talking with a patient"
                    ></div>

                </div>
            </section>

            {/* OUR STORY */}
            <section className="section">
                <div className="container story-grid">

                    <div>
                        <span className="eyebrow">WHY WE’RE HERE</span>

                        <h2>
                            Healthcare can be easier to <span>find and understand.</span>
                        </h2>
                    </div>

                    <div className="story-copy">
                        <p>
                            People often have to navigate care across different places,
                            services, and sources of information. It can be hard to know
                            where to start or what options may be available.
                        </p>

                        <p>
                            CareSphere is being built to make that journey feel more
                            manageable. We bring together practical health tools and
                            clear guidance in one welcoming digital space.
                        </p>
                    </div>

                </div>
            </section>

            {/* MISSION, VISION AND COMMITMENT */}
            <section className="values-band">
                <div className="container values-grid">

                    <article>
                        <span className="value-icon">
                            <i className="fa-solid fa-bullseye"></i>
                        </span>

                        <span className="eyebrow">OUR MISSION</span>

                        <h2>Make care easier to navigate.</h2>

                        <p>
                            Help people take informed steps in their healthcare journey
                            with useful tools and accessible information.
                        </p>
                    </article>

                    <article>
                        <span className="value-icon">
                            <i className="fa-solid fa-eye"></i>
                        </span>

                        <span className="eyebrow">OUR VISION</span>

                        <h2>A more connected care experience.</h2>

                        <p>
                            A future where people feel informed, welcomed, and empowered
                            to seek the care they need.
                        </p>
                    </article>

                    <article>
                        <span className="value-icon">
                            <i className="fa-solid fa-people-group"></i>
                        </span>

                        <span className="eyebrow">OUR COMMITMENT</span>

                        <h2>Inclusion at every step.</h2>

                        <p>
                            We aim to reflect the needs and experiences of diverse
                            communities, families, and life stages.
                        </p>
                    </article>

                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="cta-section">
                <div className="container cta-inner">

                    <div>
                        <span className="eyebrow light-eyebrow">
                            LET’S MOVE FORWARD TOGETHER
                        </span>

                        <h2>
                            Explore a more thoughtful
                            <br />
                            way to connect with care.
                        </h2>
                    </div>

                    <a className="button button-white" href="/services">
                        Explore our services
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>

                </div>
            </section>
        </>
    );
}

export default About;