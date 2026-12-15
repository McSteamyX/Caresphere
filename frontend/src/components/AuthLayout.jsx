function AuthLayout({
    brandCopy,
    heading,
    children,
    authSwitch,
    authNote,
    onSubmit = (event) => event.preventDefault(),
}) {
    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to content
            </a>

            <main id="main-content">
                <div className="auth-page">

                    <section
                        className="auth-shell container"
                        aria-label="CareSphere account"
                    >

                        {/* LEFT BRAND PANEL */}
                        <div className="auth-panel auth-panel-brand">

                            <a
                                className="auth-brand brand"
                                href="/"
                                aria-label="CareSphere home"
                            >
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
                            </a>

                            <div className="auth-brand-copy">
                                {brandCopy}
                            </div>

                            <div
                                className="auth-brand-visual"
                                aria-hidden="true"
                            >
                                <i className="fa-solid fa-heart-pulse"></i>
                                <span>Care that makes a difference.</span>
                            </div>

                        </div>

                        {/* RIGHT FORM PANEL */}
                        <div className="auth-panel auth-form-panel">

                            <a className="auth-home-link" href="/">
                                <i className="fa-solid fa-arrow-left"></i>
                                Back to Home
                            </a>

                            <div className="auth-form-content">

                                <div className="auth-heading">
                                    {heading}
                                </div>

                                <form
                                    className="auth-form"
                                    onSubmit={onSubmit}
                                >
                                    {children}
                                </form>

                                {authSwitch && (
                                    <div className="auth-switch">
                                        {authSwitch}
                                    </div>
                                )}

                                {authNote && (
                                    <div className="auth-note">
                                        {authNote}
                                    </div>
                                )}

                            </div>

                        </div>

                    </section>

                </div>
            </main>
        </>
    );
}

export default AuthLayout;