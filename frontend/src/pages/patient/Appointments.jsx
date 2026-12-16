import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function Appointments() {
    const [activeTab, setActiveTab] = useState('upcoming');
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await apiRequest('appointments/');
                setAppointments(data);
            } catch (err) {
                setError(err.message || 'Unable to load appointments.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    const today = new Date().toISOString().split('T')[0];

    const upcomingAppointments = appointments.filter(
        (appointment) =>
            appointment.appointment_date >= today &&
            appointment.status !== 'cancelled'
    );

    const pastAppointments = appointments.filter(
        (appointment) =>
            appointment.appointment_date < today ||
            ['completed', 'cancelled'].includes(appointment.status)
    );

    const displayedAppointments =
        activeTab === 'upcoming'
            ? upcomingAppointments
            : pastAppointments;

    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString(
            'en-KE',
            {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }
        );
    };

    const formatTime = (time) => {
        return new Date(`2000-01-01T${time}`).toLocaleTimeString(
            'en-KE',
            {
                hour: 'numeric',
                minute: '2-digit',
            }
        );
    };

    const formatStatus = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    return (
        <div className="patient-dashboard">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>My Appointments</h1>
                    <p>Keep track of your healthcare visits.</p>
                </div>

                <button
                    className="button"
                    onClick={() => navigate('/patient/book-appointment')}
                >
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

            {isLoading ? (
                <p>Loading appointments...</p>
            ) : error ? (
                <p className="error-message" role="alert">
                    {error}
                </p>
            ) : displayedAppointments.length > 0 ? (
                <div className="appointments-list">
                    {displayedAppointments.map((appointment) => (
                        <div
                            className="appointment-card"
                            key={appointment.id}
                        >
                            <div className="appointment-date">
                                <i className="fa-solid fa-calendar-check"></i>
                            </div>

                            <div className="appointment-details">
                                <h3>
                                    {appointment.doctor_name ||
                                        'Healthcare Provider'}
                                </h3>

                                <p>
                                    {appointment.reason ||
                                        'General consultation'}
                                </p>

                                <span>
                                    <i className="fa-regular fa-calendar"></i>
                                    {' '}{formatDate(appointment.appointment_date)}
                                </span>

                                <span>
                                    <i className="fa-regular fa-clock"></i>
                                    {' '}{formatTime(appointment.appointment_time)}
                                </span>

                                <span>
                                    <i className="fa-solid fa-location-dot"></i>
                                    {' '}
                                    {appointment.facility_name ||
                                        'Facility to be confirmed'}
                                </span>
                            </div>

                            <span
                                className={`appointment-status ${
                                    appointment.status
                                }`}
                            >
                                {formatStatus(appointment.status)}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-appointments">
                    <i className="fa-solid fa-calendar-xmark"></i>

                    <h3>
                        {activeTab === 'upcoming'
                            ? 'No upcoming appointments'
                            : 'No past appointments yet'}
                    </h3>

                    <p>
                        {activeTab === 'upcoming'
                            ? 'Your upcoming appointments will appear here.'
                            : 'Your completed appointments will appear here.'}
                    </p>
                </div>
            )}
        </div>
    );
}

export default Appointments;