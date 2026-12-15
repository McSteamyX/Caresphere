import { useState } from 'react';

function MyProfile() {
    const [isEditing, setIsEditing] = useState(false);

    const [profile, setProfile] = useState({
        firstName: 'Shanaya',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        emergencyContact: '',
    });

    const handleChange = (event) => {
        setProfile({
            ...profile,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setIsEditing(false);
        alert('Profile updated successfully!');
    };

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
                        className="button"
                        onClick={() => setIsEditing(true)}
                    >
                        <i className="fa-solid fa-pen"></i>
                        Edit Profile
                    </button>
                )}
            </div>

            <form className="profile-form" onSubmit={handleSubmit}>
                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div className="profile-avatar">
                            <i className="fa-solid fa-user"></i>
                        </div>
                        <div>
                            <h2>
                                {profile.firstName} {profile.lastName}
                            </h2>
                            <p>Patient Account</p>
                        </div>
                    </div>
                </section>

                <section className="profile-section">
                    <h3>Personal Information</h3>

                    <div className="profile-grid">
                        <div className="field-group">
                            <label htmlFor="firstName">First name</label>
                            <input
                                id="firstName"
                                name="firstName"
                                value={profile.firstName}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="lastName">Last name</label>
                            <input
                                id="lastName"
                                name="lastName"
                                value={profile.lastName}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={profile.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="phone">Phone number</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={profile.phone}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="dateOfBirth">Date of birth</label>
                            <input
                                id="dateOfBirth"
                                name="dateOfBirth"
                                type="date"
                                value={profile.dateOfBirth}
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
                                <option value="Prefer not to say">Prefer not to say</option>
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
                            <label htmlFor="emergencyContact">Emergency contact</label>
                            <input
                                id="emergencyContact"
                                name="emergencyContact"
                                value={profile.emergencyContact}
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
                            onClick={() => setIsEditing(false)}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="button">
                            Save Changes
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default MyProfile;