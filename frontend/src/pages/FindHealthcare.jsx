import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

function FindHealthcare() {
    const [facilities, setFacilities] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [careType, setCareType] = useState('');
    const [location, setLocation] = useState('');

    const [results, setResults] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const [searching, setSearching] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadHealthcare = async () => {
            try {
                const [facilityData, doctorData] = await Promise.all([
                    apiRequest('facilities/'),
                    apiRequest('doctors/'),
                ]);

                setFacilities(
                    Array.isArray(facilityData)
                        ? facilityData
                        : facilityData.results || []
                );

                setDoctors(
                    Array.isArray(doctorData)
                        ? doctorData
                        : doctorData.results || []
                );
            } catch {
                setError('Healthcare listings could not be loaded. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        loadHealthcare();
    }, []);

    const searchHealthcare = (event) => {
        if (event) event.preventDefault();

        setSearching(true);
        setError('');

        const type = careType.trim().toLowerCase();
        const area = location.trim().toLowerCase();

        const matchingFacilities = facilities.filter((facility) => {
            const facilityName = (facility.name || '').toLowerCase();
            const facilityType = (facility.facility_type || '').toLowerCase();
            const address = (facility.address || '').toLowerCase();
            const county = (facility.county || '').toLowerCase();

            const matchesType =
                !type ||
                facilityName.includes(type) ||
                facilityType.includes(type) ||
                (type === 'maternity' &&
                    (facilityName.includes('maternity') ||
                        facilityType.includes('hospital') ||
                        facilityType.includes('clinic')));

            const matchesLocation =
                !area ||
                address.includes(area) ||
                county.includes(area);

            return matchesType && matchesLocation;
        });

        const matchingDoctors = doctors.filter((doctor) => {
            const specialization = (doctor.specialization || '').toLowerCase();
            const matchesType =
                !type ||
                specialization.includes(type) ||
                (type === 'specialists' && specialization.length > 0);

            return matchesType && !area;
        });

        setResults({
            facilities: matchingFacilities,
            doctors: matchingDoctors,
        });

        setSearching(false);
    };

    const chooseCategory = (category) => {
        setCareType(category);
        setLocation('');
        setSelectedCategory(category);

        const type = category.toLowerCase();

        const matchingFacilities = facilities.filter((facility) => {
            const name = (facility.name || '').toLowerCase();
            const facilityType = (facility.facility_type || '').toLowerCase();

            if (type === 'maternity') {
                return name.includes('maternity') ||
                    facilityType.includes('hospital') ||
                    facilityType.includes('clinic');
            }

            if (type === 'specialists') return false;

            return facilityType.includes(type);
        });

        const matchingDoctors = doctors.filter((doctor) =>
            (doctor.specialization || '').toLowerCase().includes(type)
        );

        setResults({
            facilities: matchingFacilities,
            doctors: matchingDoctors,
        });
    };

    const categories = [
        {
            name: 'Hospitals',
            type: 'hospital',
            description: 'General and specialist care',
            icon: 'fa-hospital',
        },
        {
            name: 'Clinics',
            type: 'clinic',
            description: 'Local and outpatient care',
            icon: 'fa-house-medical',
        },
        {
            name: 'Maternity',
            type: 'maternity',
            description: 'Pregnancy and birth support',
            icon: 'fa-person-pregnant',
        },
        {
            name: 'Laboratories',
            type: 'laboratory',
            description: 'Testing and diagnostics',
            icon: 'fa-flask',
        },
        {
            name: 'Pharmacies',
            type: 'pharmacy',
            description: 'Medication and advice',
            icon: 'fa-prescription-bottle-medical',
        },
        {
            name: 'Specialists',
            type: 'specialists',
            description: 'Focused health expertise',
            icon: 'fa-user-doctor',
        },
    ];

    return (
        <>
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

            <section className="search-section">
                <div className="container">
                    <form
                        className="search-panel"
                        onSubmit={searchHealthcare}
                    >
                        <label>
                            <span>What kind of care?</span>

                            <span className="input-icon">
                                <i className="fa-solid fa-magnifying-glass"></i>

                                <input
                                    type="search"
                                    name="type"
                                    value={careType}
                                    onChange={(event) =>
                                        setCareType(event.target.value)
                                    }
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
                                    value={location}
                                    onChange={(event) =>
                                        setLocation(event.target.value)
                                    }
                                    placeholder="Town, county or area"
                                />
                            </span>
                        </label>

                        <button
                            className="button"
                            type="submit"
                            disabled={loading || searching}
                        >
                            {searching ? 'Searching...' : 'Explore options'}
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </form>

                    <p className="search-note">
                        <i className="fa-solid fa-circle-info"></i>
                        Search available healthcare listings without signing in.
                    </p>
                </div>
            </section>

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
                        {categories.map((category) => (
                            <button
                                type="button"
                                className={`category-card ${selectedCategory === category.type ? 'selected' : ''}`}
                                key={category.type}
                                onClick={() => chooseCategory(category.type)}
                                disabled={loading}
                            >
                                <i className={`fa-solid ${category.icon}`}></i>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section healthcare-results">
                <div className="container">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">HEALTHCARE DIRECTORY</span>
                            <h2>Available healthcare options</h2>
                        </div>
                    </div>

                    {loading && <p>Loading healthcare listings...</p>}

                    {error && <p className="form-error">{error}</p>}

                    {!loading && results && (
                        <>
                            <div className="results-heading">
                                <div>
                                    <h3>Healthcare facilities</h3>
                                    <p>{results.facilities.length} {results.facilities.length === 1 ? 'facility' : 'facilities'} found</p>
                                </div>
                            </div>

                            {results.facilities.length === 0 ? (
                                <p>No matching facilities found.</p>
                            ) : (
                                <div className="category-grid">
                                    {results.facilities.map((facility) => (
                                        <article
                                            className="healthcare-card"
                                            key={facility.id}
                                        >
                                            <i className="fa-solid fa-hospital"></i>
                                            <h3>{facility.name}</h3>
                                            <p>{facility.facility_type?.replaceAll('_', ' ')}</p>
                                            <p>
                                                <i className="fa-solid fa-location-dot"></i>{' '}
                                                {facility.address}, {facility.county}
                                            </p>
                                            {facility.phone && (
                                                <p>
                                                    <i className="fa-solid fa-phone"></i>{' '}
                                                    {facility.phone}
                                                </p>
                                            )}
                                            {facility.website && (
                                                <a
                                                    href={facility.website}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Visit website
                                                </a>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            )}

                            {results.doctors.length > 0 && (
                                <>
                                    <h3>Healthcare specialists</h3>

                                    <div className="category-grid">
                                        {results.doctors.map((doctor) => (
                                            <article
                                                className="healthcare-card"
                                                key={doctor.id}
                                            >
                                                <i className="fa-solid fa-user-doctor"></i>
                                                <h3>{doctor.specialization}</h3>
                                                <p>
                                                    {doctor.is_available
                                                        ? 'Available'
                                                        : 'Currently unavailable'}
                                                </p>
                                                {doctor.phone_number && (
                                                    <p>{doctor.phone_number}</p>
                                                )}
                                            </article>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}

                    {!loading && !results && (
                        <div className="search-empty-state">
                            <i className="fa-solid fa-compass" aria-hidden="true"></i>
                            <h3>Start your healthcare search</h3>
                            <p>Choose a category or enter a care type and location above to explore available listings.</p>
                        </div>
                    )}
                </div>
            </section>

            <section className="how-section">
                <div className="container how-grid">
                    <div>
                        <span className="eyebrow">A SIMPLE PLACE TO START</span>

                        <h2>
                            Discover care with <span>more confidence.</span>
                        </h2>

                        <p>
                            Explore healthcare options by the type of care
                            you need and the area that works for you.
                        </p>
                    </div>

                    <div className="steps">
                        <article>
                            <span>01</span>
                            <div>
                                <h3>Choose a category</h3>
                                <p>Start with the kind of facility or care you need.</p>
                            </div>
                        </article>

                        <article>
                            <span>02</span>
                            <div>
                                <h3>Add a location</h3>
                                <p>Enter a town, county, or area.</p>
                            </div>
                        </article>

                        <article>
                            <span>03</span>
                            <div>
                                <h3>Review your options</h3>
                                <p>Explore the matching healthcare listings.</p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </>
    );
}

export default FindHealthcare;
