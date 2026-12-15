import { useState } from 'react';

function RoleSelection() {
    const [selectedRole, setSelectedRole] = useState('');

    const handleContinue = () => {
        if (selectedRole === 'Patient') {
            window.location.href = '/register';
        }
    };

    return (
        <div className="role-page">
            <section className="role-intro" aria-labelledby="role-page-title">
                <div className="container narrow center">
                    <span className="eyebrow">
                        <i className="fa-solid fa-heart-pulse"></i>
                        {' '}YOUR CARESPHERE STARTS HERE
                    </span>

                    <h1 id="role-page-title">
                        Welcome to <span>CareSphere</span>
                    </h1>

                    <p className="lead">
                        Your healthcare journey starts here. Choose how you
                        would like to use CareSphere.
                    </p>
                </div>
            </section>

            <section
                className="role-selection-section"
                aria-labelledby="role-options-title"
            >
                <div className="container role-selection-container">
                    <h2 id="role-options-title" className="sr-only">
                        Choose a role
                    </h2>

                    <div className="role-grid">

                        {/* PATIENT */}
                        <button
                            className={`role-card ${selectedRole === 'Patient' ? 'selected' : ''}`}
                            type="button"
                            onClick={() => setSelectedRole('Patient')}
                            aria-pressed={selectedRole === 'Patient'}
                        >
                            <span className="role-icon">
                                <i className="fa-solid fa-user" aria-hidden="true"></i>
                            </span>

                            <span className="role-card-content">
                                <strong>Patient</strong>
                                <span>
                                    Manage your health, appointments and
                                    personal medical information.
                                </span>
                            </span>

                            <i className="fa-solid fa-check role-check" aria-hidden="true"></i>
                        </button>

                        {/* DOCTOR */}
                        <button
                            className="role-card coming-soon"
                            type="button"
                            disabled
                            aria-disabled="true"
                        >
                            <span className="role-icon mint">
                                <i className="fa-solid fa-stethoscope" aria-hidden="true"></i>
                            </span>

                            <span className="role-card-content">
                                <strong>Doctor</strong>
                                <span>
                                    Manage consultations, patients and care plans.
                                </span>
                            </span>

                            <span className="coming-soon-label">
                                Coming Soon
                            </span>
                        </button>

                        {/* RECEPTIONIST */}
                        <button
                            className="role-card coming-soon"
                            type="button"
                            disabled
                            aria-disabled="true"
                        >
                            <span className="role-icon peach">
                                <i className="fa-solid fa-clipboard-list" aria-hidden="true"></i>
                            </span>

                            <span className="role-card-content">
                                <strong>Receptionist</strong>
                                <span>
                                    Coordinate appointments, patient registration
                                    and check-ins.
                                </span>
                            </span>

                            <span className="coming-soon-label">
                                Coming Soon
                            </span>
                        </button>

                        {/* ADMINISTRATOR */}
                        <button
                            className="role-card coming-soon"
                            type="button"
                            disabled
                            aria-disabled="true"
                        >
                            <span className="role-icon lavender">
                                <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                            </span>

                            <span className="role-card-content">
                                <strong>Administrator</strong>
                                <span>
                                    Manage platform operations, users and
                                    healthcare facilities.
                                </span>
                            </span>

                            <span className="coming-soon-label">
                                Coming Soon
                            </span>
                        </button>

                    </div>

                    <div className="role-actions">
                        <button
                            className="button role-continue"
                            type="button"
                            onClick={handleContinue}
                            disabled={selectedRole !== 'Patient'}
                        >
                            Continue
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                        <p className="role-feedback" role="status" aria-live="polite">
                            {!selectedRole
                                ? 'Please select a role to continue.'
                                : 'Patient selected.'}
                        </p>
                    </div>

                    <p className="role-login">
                        Already have an account?{' '}
                        <a className="role-login-link" href="/login">
                            Log in
                        </a>
                    </p>
                </div>
            </section>
        </div>
    );
}

export default RoleSelection;