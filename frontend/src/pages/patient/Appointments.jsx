import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Appointments() {
    const [activeTab, setActiveTab] = useState('upcoming');
    const navigate = useNavigate();

    const appointments = [
        {
            id: 1,
            doctor: 'Dr. Healthcare Provider',
            specialty: 'General Practitioner',
            date: 'January 12, 2027',
            time: '10:00 AM',
            status: 'Confirmed',
            location: 'CareSphere Medical Centre',
        },
        {
            id: 2,
            doctor: 'Dr. Sarah Mwangi',
            specialty: 'Cardiologist',
            date: 'January 18, 2027',
            time: '11:30 AM',
            status: 'Pending',
            location: 'City Healthcare Clinic',
        },
    ];

    return (
        <div className="patient-dashboard">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>My Appointments</h1>
                    <p>Keep track of your healthcare visits.</p>
                </div>

                <button className="button" onClick={() => navigate('/patient/book-appointment')}>
                    <i className="fa-solid fa-plus"></i>
                    Book Appointment
                </button>
            </div>

            <div className="appointment-tabs">
                <button
                    className={activeTab === 'upcoming' ? 'active' : ''}
                    onClick={() => setActiveTab('upcoming')}
                >
                    Upcoming
                </button>

                <button
                    className={activeTab === 'past' ? 'active' : ''}
                    onClick={() => setActiveTab('past')}
                >
                    Past Appointments
                </button>
            </div>

            {activeTab === 'upcoming' ? (
                <div className="appointments-list">
                    {appointments.map((appointment) => (
                        <div className="appointment-card" key={appointment.id}>
                            <div className="appointment-date">
                                <i className="fa-solid fa-calendar-check"></i>
                            </div>

                            <div className="appointment-details">
                                <h3>{appointment.doctor}</h3>
                                <p>{appointment.specialty}</p>

                                <span>
                                    <i className="fa-regular fa-calendar"></i>
                                    {' '}{appointment.date}
                                </span>

                                <span>
                                    <i className="fa-regular fa-clock"></i>
                                    {' '}{appointment.time}
                                </span>

                                <span>
                                    <i className="fa-solid fa-location-dot"></i>
                                    {' '}{appointment.location}
                                </span>
                            </div>

                            <span className={`appointment-status ${appointment.status.toLowerCase()}`}>
                                {appointment.status}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-appointments">
                    <i className="fa-solid fa-calendar-xmark"></i>
                    <h3>No past appointments yet</h3>
                    <p>Your completed appointments will appear here.</p>
                </div>
            )}
        </div>
    );
}

export default Appointments;