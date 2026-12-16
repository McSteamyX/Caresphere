import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

function MyProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [profile, setProfile] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        date_of_birth: '',
        gender: '',
        address: '',
        emergency_contact_name: '',
        emergency_contact_phone: '',
    });

    const [originalProfile, setOriginalProfile] = useState(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await apiRequest('patients/');

            const savedUser = JSON.parse(
                localStorage.getItem('caresphere_user') || '{}'
            );

            const loadedProfile = {
                first_name: data.first_name || '',
                last_name: data.last_name || '',
                email: savedUser.email || '',
                phone_number: data.phone_number || '',
                date_of_birth: data.date_of_birth || '',
                gender: data.gender || '',
                address: data.address || '',
                emergency_contact_name: data.emergency_contact_name || '',
                emergency_contact_phone: data.emergency_contact_phone || '',
            };

            setProfile(loadedProfile);
            setOriginalProfile(loadedProfile);
        } catch (err) {
            setError(err.message || 'Could not load your profile.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleCancel = () => {
        setProfile(originalProfile);
        setIsEditing(false);
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError('');
            setSuccess('');

            const updateData = {
                first_name: profile.first_name,
                last_name: profile.last_name,
                phone_number: profile.phone_number,
                date_of_birth: profile.date_of_birth || null,
                gender: profile.gender,
                address: profile.address,
                emergency_contact_name: profile.emergency_contact_name,
                emergency_contact_phone: profile.emergency_contact_phone,
            };

            const updatedData = await apiRequest('patients/', {
                method: 'PATCH',
                body: JSON.stringify(updateData),
            });

            const savedProfile = {
                ...profile,
                first_name: updatedData.first_name || '',
                last_name: updatedData.last_name || '',
                phone_number: updatedData.phone_number || '',
                date_of_birth: updatedData.date_of_birth || '',
                gender: updatedData.gender || '',
                address: updatedData.address || '',
                emergency_contact_name: updatedData.emergency_contact_name || '',
                emergency_contact_phone: updatedData.emergency_contact_phone || '',
            };

            setProfile(savedProfile);
            setOriginalProfile(savedProfile);
            setIsEditing(false);
            setSuccess('Your profile has been updated successfully.');
        } catch (err) {
            setError(err.message || 'Could not update your profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="patient-dashboard">
                <p>Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="patient-dashboard">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>My Profile</h1>
                    <p>Manage your personal information.</p>
                </div>

                {!isEditing && (
                    <button
                        type="button"
                        className="button"
                        onClick={() => {
                            setIsEditing(true);
                            setSuccess('');
                        }}
                    >
                        <i className="fa-solid fa-pen"></i>
                        Edit Profile
                    </button>
                )}
            </div>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}

            <form className="profile-form" onSubmit={handleSubmit}>
                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div className="profile-avatar">
                            <i className="fa-solid fa-user"></i>
                        </div>

                        <div>
                            <h2>
                                {profile.first_name} {profile.last_name}
                            </h2>
                            <p>Patient Account</p>
                        </div>
                    </div>
                </section>

                <section className="profile-section">
                    <h3>Personal Information</h3>

                    <div className="profile-grid">
                        <div className="field-group">
                            <label htmlFor="first_name">First name</label>
                            <input
                                id="first_name"
                                name="first_name"
                                value={profile.first_name}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="last_name">Last name</label>
                            <input
                                id="last_name"
                                name="last_name"
                                value={profile.last_name}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                type="email"
                                value={profile.email}
                                disabled
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="phone_number">Phone number</label>
                            <input
                                id="phone_number"
                                name="phone_number"
                                type="tel"
                                value={profile.phone_number}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="date_of_birth">Date of birth</label>
                            <input
                                id="date_of_birth"
                                name="date_of_birth"
                                type="date"
                                value={profile.date_of_birth}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="gender">Gender</label>
                            <select
                                id="gender"
                                name="gender"
                                value={profile.gender}
                                onChange={handleChange}
                                disabled={!isEditing}
                            >
                                <option value="">Select gender</option>
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                                <option value="Prefer not to say">
                                    Prefer not to say
                                </option>
                            </select>
                        </div>

                        <div className="field-group">
                            <label htmlFor="address">Residential address</label>
                            <input
                                id="address"
                                name="address"
                                value={profile.address}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="emergency_contact_name">
                                Emergency contact name
                            </label>
                            <input
                                id="emergency_contact_name"
                                name="emergency_contact_name"
                                value={profile.emergency_contact_name}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="emergency_contact_phone">
                                Emergency contact phone
                            </label>
                            <input
                                id="emergency_contact_phone"
                                name="emergency_contact_phone"
                                type="tel"
                                value={profile.emergency_contact_phone}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                    </div>
                </section>

                {isEditing && (
                    <div className="profile-actions">
                        <button
                            type="button"
                            className="button button-outline"
                            onClick={handleCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="button"
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default MyProfile;