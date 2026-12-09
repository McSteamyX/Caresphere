function Contact() {
    return (
        <>
            {/* PAGE INTRODUCTION */}
            <section className="page-intro">
                <div className="container narrow center">

                    <span className="eyebrow">WE’RE HERE TO LISTEN</span>

                    <h1>
                        Let’s start a <span>conversation.</span>
                    </h1>

                    <p className="lead">
                        Have a question, an idea, or feedback? Send us a note
                        and help shape a more supportive health experience.
                    </p>

                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="section contact-section">
                <div className="container contact-grid">

                    {/* CONTACT INFORMATION */}
                    <aside className="contact-aside">

                        <span className="eyebrow">GET IN TOUCH</span>

                        <h2>We’d love to hear from you.</h2>

                        <p>
                            CareSphere is growing. Reach out with a question
                            or share what would make healthcare easier for you.
                        </p>

                        {/* EMAIL */}
                        <div className="contact-method">

                            <span className="icon-tile">
                                <i className="fa-solid fa-envelope"></i>
                            </span>

                            <div>
                                <small>EMAIL</small>
                                <strong>Coming soon</strong>
                                <span>Our email address will be added here.</span>
                            </div>

                        </div>

                        {/* PHONE */}
                        <div className="contact-method">

                            <span className="icon-tile mint">
                                <i className="fa-solid fa-phone"></i>
                            </span>

                            <div>
                                <small>PHONE</small>
                                <strong>Coming soon</strong>
                                <span>Our phone number will be added here.</span>
                            </div>

                        </div>

                        {/* CONTACT NOTE */}
                        <div className="contact-aside-note">
                            <i className="fa-solid fa-heart"></i>
                            Thank you for helping us build care that works for everyone.
                        </div>

                    </aside>

                    {/* CONTACT FORM */}
                    <form
                        className="contact-form"
                        onSubmit={(event) => event.preventDefault()}
                    >

                        <h2>Send us a message</h2>

                        <p>Fields marked with * are required.</p>

                        <div className="form-row">

                            <label>
                                Your name *
                                <input
                                    type="text"
                                    name="name"
                                    autoComplete="name"
                                    required
                                    placeholder="e.g. Amina Wanjiku"
                                />
                            </label>

                            <label>
                                Email address *
                                <input
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    required
                                    placeholder="you@example.com"
                                />
                            </label>

                        </div>

                        <label>
                            Subject
                            <input
                                type="text"
                                name="subject"
                                placeholder="What would you like to talk about?"
                            />
                        </label>

                        <label>
                            Your message *
                            <textarea
                                name="message"
                                rows="5"
                                required
                                placeholder="Write your message here…"
                            ></textarea>
                        </label>

                        <button className="button" type="submit">
                            Send message
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                        <small className="form-note">
                            <i className="fa-solid fa-lock"></i>
                            This form is a visual preview and does not send messages yet.
                        </small>

                    </form>

                </div>
            </section>
        </>
    );
}

export default Contact;