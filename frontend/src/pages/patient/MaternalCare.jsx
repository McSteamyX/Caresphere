function MaternalCare() {
    const careServices = [
        {
            icon: 'fa-person-pregnant',
            title: 'Antenatal Care',
            description: 'Information about pregnancy check-ups, maternal health and preparing for childbirth.',
            label: 'Maternal Health',
            url: 'https://www.ewene.ke/',
        },
        {
            icon: 'fa-baby',
            title: 'Postnatal Care',
            description: 'Guidance on recovery after childbirth and caring for yourself and your newborn.',
            label: 'Maternal Health',
            url: 'https://www.health.go.ke/sites/default/files/2023-05/Mother%20Child%20Health%20Handbook%20MOH-FOR%20PRINT.pdf',
        },
        {
            icon: 'fa-syringe',
            title: 'Child Immunisation',
            description: 'Learn about routine childhood vaccinations and the importance of immunisation.',
            label: 'Child Health',
            url: 'https://repository.familyhealth.go.ke/',  
        },
        {
            icon: 'fa-heart',
            title: 'Child Wellness',
            description: 'Explore general information about child development, nutrition and healthy growth.',
            label: 'Child Health',
            url: 'https://www.health.go.ke/sites/default/files/2023-05/Mother%20Child%20Health%20Handbook%20MOH-FOR%20PRINT.pdf'
        },
    ];

    return (
        <div className="patient-dashboard maternal-page">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>Maternal & Child Care</h1>
                    <p>
                        Supporting healthier mothers, babies and families.
                    </p>
                </div>
            </div>

            <section className="maternal-welcome">
                <div>
                    <span>CARE FOR EVERY STAGE</span>
                    <h2>Healthy beginnings matter.</h2>
                    <p>
                        Access helpful information and resources for
                        pregnancy, newborn care and child wellness.
                    </p>
                </div>

                <div className="maternal-welcome-icon">
                    <i className="fa-solid fa-hands-holding-child"></i>
                </div>
            </section>

            <section className="maternal-services">
                <div className="journal-section-heading">
                    <div>
                        <h2>Care & Wellness Resources</h2>
                        <p>Explore the healthcare information available.</p>
                    </div>
                </div>

                <div className="maternal-card-grid">
                    {careServices.map((service) => (
                        <article className="maternal-card" key={service.title}>
                            <div className="maternal-card-icon">
                                <i className={`fa-solid ${service.icon}`}></i>
                            </div>

                            <span className="maternal-card-label">
                                {service.label}
                            </span>

                            <h3>{service.title}</h3>
                            <p>{service.description}</p>

                            <span className="maternal-card-link">
                                <a href={service.url} target="_blank" rel="noopener noreferrer">
                                    Learn more
                                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                </a>
                            </span>
                        </article>
                    ))}
                </div>
            </section>

            <section className="maternal-reminder">
                <div className="maternal-reminder-icon">
                    <i className="fa-solid fa-circle-info"></i>
                </div>

                <div>
                    <h3>Important health reminder</h3>
                    <p>
                        Online information is not a replacement for
                        professional medical care. Speak with a qualified
                        healthcare provider about personal health concerns
                        and recommended check-ups.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default MaternalCare;