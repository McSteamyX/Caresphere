import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

function PatientFile() {
    const [profile, setProfile] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [records, setRecords] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [journal, setJournal] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadPatientFile = async () => {
            try {
                const results = await Promise.all([
                    apiRequest('patients/'),
                    apiRequest('appointments/'),
                    apiRequest('medical-records/'),
                    apiRequest('prescriptions/'),
                    apiRequest('journal/'),
                ]);

                setProfile(results[0]);
                setAppointments(results[1]);
                setRecords(results[2]);
                setPrescriptions(results[3]);
                setJournal(results[4]);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadPatientFile();
    }, []);

    const formatDate = (date) => {
        if (!date) return 'Not provided';

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-KE', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="patient-dashboard">
                <h1>My Patient File</h1>
                <p>Loading your patient information...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="patient-dashboard">
                <h1>My Patient File</h1>
                <div className="error-message" role="alert">
                    Unable to load your patient file: {error}
                </div>
            </div>
        );
    }

    return (
        <div className="patient-dashboard">

            <header className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>My Patient File</h1>
                    <p>Your personal healthcare information in one place.</p>
                </div>
            </header>

            {/* PERSONAL INFORMATION */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Personal Information</h2>
                        <p>Your registered patient details.</p>
                    </div>
                </div>

                <div className="overview-grid">
                    <div>
                        <span>Full Name</span>
                        <h3>{profile?.first_name} {profile?.last_name}</h3>
                    </div>

                    <div>
                        <span>Email Address</span>
                        <h3>{profile?.email || 'Not provided'}</h3>
                    </div>

                    <div>
                        <span>Phone Number</span>
                        <h3>{profile?.phone_number || 'Not provided'}</h3>
                    </div>

                    <div>
                        <span>Date of Birth</span>
                        <h3>{formatDate(profile?.date_of_birth)}</h3>
                    </div>

                    <div>
                        <span>Gender</span>
                        <h3>{profile?.gender || 'Not provided'}</h3>
                    </div>

                    <div>
                        <span>Address</span>
                        <h3>{profile?.address || 'Not provided'}</h3>
                    </div>
                </div>
            </section>

            {/* EMERGENCY CONTACT */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Emergency Contact</h2>
                        <p>Contact information provided for emergencies.</p>
                    </div>
                </div>

                <p>
                    <strong>Name: </strong>
                    {profile?.emergency_contact_name || 'Not provided'}
                </p>

                <p>
                    <strong>Phone: </strong>
                    {profile?.emergency_contact_phone || 'Not provided'}
                </p>
            </section>

            {/* APPOINTMENTS */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Appointment History</h2>
                        <p>Your recorded healthcare appointments.</p>
                    </div>
                </div>

                {appointments.length === 0 ? (
                    <p>No appointments recorded yet.</p>
                ) : (
                    appointments.map((appointment) => (
                        <article className="activity-item" key={appointment.id}>
                            <div className="activity-icon">
                                <i className="fa-solid fa-calendar-check"></i>
                            </div>
                            <div>
                                <strong>{appointment.reason || 'Appointment'}</strong>
                                <p>{formatDate(appointment.appointment_date)}</p>
                            </div>
                            <span>{appointment.status}</span>
                        </article>
                    ))
                )}
            </section>

            {/* MEDICAL RECORDS */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Medical Records</h2>
                        <p>Clinical records added to your patient file.</p>
                    </div>
                </div>

                {records.length === 0 ? (
                    <p>No medical records have been added yet.</p>
                ) : (
                    records.map((record) => (
                        <article className="activity-item" key={record.id}>
                            <div className="activity-icon">
                                <i className="fa-solid fa-file-medical"></i>
                            </div>
                            <div>
                                <strong>{record.diagnosis}</strong>
                                <p>{record.notes}</p>
                                <span>{formatDate(record.record_date)}</span>
                            </div>
                        </article>
                    ))
                )}
            </section>

            {/* PRESCRIPTIONS */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Prescriptions</h2>
                        <p>Your recorded medication instructions.</p>
                    </div>
                </div>

                {prescriptions.length === 0 ? (
                    <p>No prescriptions have been added yet.</p>
                ) : (
                    prescriptions.map((prescription) => (
                        <article className="activity-item" key={prescription.id}>
                            <div className="activity-icon">
                                <i className="fa-solid fa-prescription-bottle-medical"></i>
                            </div>
                            <div>
                                <strong>{prescription.medication_name}</strong>
                                <p>Dosage: {prescription.dosage}</p>
                                <p>Frequency: {prescription.frequency}</p>
                                <p>{prescription.instructions}</p>
                                <span>
                                    {formatDate(prescription.start_date)}
                                    {prescription.end_date
                                        ? ` – ${formatDate(prescription.end_date)}`
                                        : ''}
                                </span>
                            </div>
                        </article>
                    ))
                )}
            </section>

            {/* HEALTH JOURNAL */}
            <section className="dashboard-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Health Journal</h2>
                        <p>Your personal health observations.</p>
                    </div>
                </div>

                {journal.length === 0 ? (
                    <p>No journal entries recorded yet.</p>
                ) : (
                    journal.map((entry) => (
                        <article className="activity-item" key={entry.id}>
                            <div className="activity-icon">
                                <i className="fa-solid fa-book-medical"></i>
                            </div>
                            <div>
                                <strong>{entry.title}</strong>
                                <p>{entry.entry}</p>
                                <span>{formatDate(entry.entry_date)}</span>
                            </div>
                        </article>
                    ))
                )}
            </section>

        </div>
    );
}

export default PatientFile;