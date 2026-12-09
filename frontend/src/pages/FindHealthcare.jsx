function FindHealthcare() {
    return (
        <>
            {/* PAGE INTRODUCTION */}
            <section className="page-intro find-intro">
                <div className="container narrow center">

                    <span className="eyebrow">CARE STARTS WITH A PLACE</span>

                    <h1>
                        Find care that’s <span>closer to you.</span>
                    </h1>

                    <p className="lead">
                        Explore healthcare options by type and location.
                        You can browse without creating an account.
                    </p>

                </div>
            </section>

            {/* SEARCH SECTION */}
            <section className="search-section">
                <div className="container">

                    <form
                        className="search-panel"
                        onSubmit={(event) => event.preventDefault()}
                    >

                        <label>
                            <span>What kind of care?</span>

                            <span className="input-icon">
                                <i className="fa-solid fa-magnifying-glass"></i>

                                <input
                                    type="search"
                                    name="type"
                                    placeholder="Hospital, clinic, pharmacy…"
                                />
                            </span>
                        </label>

                        <label>
                            <span>Where?</span>

                            <span className="input-icon">
                                <i className="fa-solid fa-location-dot"></i>

                                <input
                                    type="text"
                                    name="location"
                                    placeholder="Town, county or area"
                                />
                            </span>
                        </label>

                        <button className="button" type="submit">
                            Explore options
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                    </form>

                    <p className="search-note">
                        <i className="fa-solid fa-circle-info"></i>
                        Facility search is a preview. Live listings are not available yet.
                    </p>

                </div>
            </section>

            {/* HEALTHCARE CATEGORIES */}
            <section className="section categories-section">
                <div className="container">

                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">EXPLORE BY CATEGORY</span>

                            <h2>
                                What kind of care are you <span>looking for?</span>
                            </h2>
                        </div>
                    </div>

                    <div className="category-grid">

                        <article>
                            <i className="fa-solid fa-hospital"></i>
                            <h3>Hospitals</h3>
                            <p>General and specialist care</p>
                        </article>

                        <article>
                            <i className="fa-solid fa-house-medical"></i>
                            <h3>Clinics</h3>
                            <p>Local and outpatient care</p>
                        </article>

                        <article>
                            <i className="fa-solid fa-person-pregnant"></i>
                            <h3>Maternity</h3>
                            <p>Pregnancy and birth support</p>
                        </article>

                        <article>
                            <i className="fa-solid fa-flask"></i>
                            <h3>Laboratories</h3>
                            <p>Testing and diagnostics</p>
                        </article>

                        <article>
                            <i className="fa-solid fa-prescription-bottle-medical"></i>
                            <h3>Pharmacies</h3>
                            <p>Medication and advice</p>
                        </article>

                        <article>
                            <i className="fa-solid fa-user-doctor"></i>
                            <h3>Specialists</h3>
                            <p>Focused health expertise</p>
                        </article>

                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="how-section">
                <div className="container how-grid">

                    <div>
                        <span className="eyebrow">A SIMPLE PLACE TO START</span>

                        <h2>
                            Discover care with <span>more confidence.</span>
                        </h2>

                        <p>
                            When facility discovery becomes available, you’ll be able
                            to explore options by the type of care you need and the
                            area that works for you.
                        </p>
                    </div>

                    <div className="steps">

                        <article>
                            <span>01</span>

                            <div>
                                <h3>Choose a category</h3>
                                <p>
                                    Start with the kind of facility or care you’re looking for.
                                </p>
                            </div>
                        </article>

                        <article>
                            <span>02</span>

                            <div>
                                <h3>Add a location</h3>
                                <p>
                                    Enter a town, county, or area to focus your search.
                                </p>
                            </div>
                        </article>

                        <article>
                            <span>03</span>

                            <div>
                                <h3>Review your options</h3>
                                <p>
                                    Compare relevant information when listings are available.
                                </p>
                            </div>
                        </article>

                    </div>
                </div>
            </section>
        </>
    );
}

export default FindHealthcare;