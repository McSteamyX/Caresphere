import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function BookAppointment() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        facility: '',
        appointmentType: '',
        date: '',
        time: '',
        reason: '',
        notes: '',
    });

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        setIsSubmitting(true);

        try {
            const bookingReason = [
                `Appointment type: ${formData.appointmentType}`,
                `Reason: ${formData.reason}`,
                formData.facility
                    ? `Preferred facility: ${formData.facility}`
                    : '',
                formData.notes
                    ? `Additional notes: ${formData.notes}`
                    : '',
            ]
                .filter(Boolean)
                .join('\n');

            await apiRequest('appointments/', {
                method: 'POST',
                body: JSON.stringify({
                    appointment_date: formData.date,
                    appointment_time: formData.time,
                    reason: bookingReason,
                    doctor: null,
                    facility: null,
                }),
            });

            navigate('/patient/appointments', {
                state: { bookingSuccess: true },
            });

        } catch (err) {
            setError(
                err.message || 'Unable to submit your appointment request.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="patient-dashboard">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>Book an Appointment</h1>
                    <p>Schedule a healthcare visit at your convenience.</p>
                </div>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>

                <div className="booking-form-section">
                    <div className="booking-section-heading">
                        <span className="booking-step">01</span>
                        <div>
                            <h3>Appointment Details</h3>
                            <p>Tell us about the healthcare service you need.</p>
                        </div>
                    </div>

                    <div className="field-group">
                        <label htmlFor="facility">
                            Healthcare facility
                        </label>

                        <input
                            id="facility"
                            name="facility"
                            value={formData.facility}
                            onChange={handleChange}
                            placeholder="Enter healthcare facility"
                            required
                        />
                    </div>

                    <div className="field-group">
                        <label htmlFor="appointmentType">
                            Appointment type
                        </label>

                        <select
                            id="appointmentType"
                            name="appointmentType"
                            value={formData.appointmentType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select appointment type
                            </option>
                            <option value="General consultation">
                                General consultation
                            </option>
                            <option value="Dental care">
                                Dental care
                            </option>
                            <option value="Eye care">
                                Eye care
                            </option>
                            <option value="Maternal care">
                                Maternal care
                            </option>
                            <option value="Child healthcare">
                                Child healthcare
                            </option>
                            <option value="Follow-up">
                                Follow-up visit
                            </option>
                            <option value="Other">
                                Other
                            </option>
                        </select>
                    </div>
                </div>

                <div className="booking-form-section">
                    <div className="booking-section-heading">
                        <span className="booking-step">02</span>
                        <div>
                            <h3>Preferred Schedule</h3>
                            <p>Choose a date and time that works for you.</p>
                        </div>
                    </div>

                    <div className="booking-form-row">
                        <div className="field-group">
                            <label htmlFor="date">
                                Preferred date
                            </label>

                            <input
                                type="date"
                                id="date"
                                name="date"
                                min={new Date().toLocaleDateString('en-CA')}
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="time">
                                Preferred time
                            </label>

                            <input
                                type="time"
                                id="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="booking-form-section">
                    <div className="booking-section-heading">
                        <span className="booking-step">03</span>
                        <div>
                            <h3>Reason for Visit</h3>
                            <p>Help the healthcare provider understand your needs.</p>
                        </div>
                    </div>

                    <div className="field-group">
                        <label htmlFor="reason">
                            Reason for appointment
                        </label>

                        <input
                            id="reason"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            placeholder="Briefly describe your reason"
                            required
                        />
                    </div>

                    <div className="field-group">
                        <label htmlFor="notes">
                            Additional notes (optional)
                        </label>

                        <textarea
                            id="notes"
                            name="notes"
                            rows="4"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any additional information..."
                        />
                    </div>
                </div>

                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                <div className="booking-form-actions">
                    <button
                        type="button"
                        className="button button-outline"
                        onClick={() => navigate('/patient/appointments')}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? 'Submitting...'
                            : 'Submit Request'}

                        {!isSubmitting && (
                            <i className="fa-solid fa-arrow-right"></i>
                        )}
                    </button>
                </div>

            </form>
        </div>
    );
}

export default BookAppointment;
