import { useState } from 'react';

function Settings() {
    const [settings, setSettings] = useState({
        appointmentReminders: true,
        emailNotifications: true,
        smsNotifications: false,
        healthUpdates: true,
        profileVisibility: false,
    });

    const handleChange = (event) => {
        const { name, checked } = event.target;

        setSettings({
            ...settings,
            [name]: checked,
        });
    };

    const handleSave = (event) => {
        event.preventDefault();
        alert('Settings saved successfully!');
    };

    return (
        <div className="patient-dashboard">

            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>Settings</h1>
                    <p>Manage your notifications and account preferences.</p>
                </div>
            </div>

            <form className="settings-form" onSubmit={handleSave}>

                <section className="settings-section">
                    <div className="settings-section-heading">
                        <i className="fa-solid fa-bell"></i>
                        <div>
                            <h2>Notifications</h2>
                            <p>Choose which updates you would like to receive.</p>
                        </div>
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>Appointment reminders</h3>
                            <p>Receive reminders about upcoming appointments.</p>
                        </div>
                        <input
                            type="checkbox"
                            name="appointmentReminders"
                            checked={settings.appointmentReminders}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>Email notifications</h3>
                            <p>Receive healthcare updates through email.</p>
                        </div>
                        <input
                            type="checkbox"
                            name="emailNotifications"
                            checked={settings.emailNotifications}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>SMS notifications</h3>
                            <p>Receive important updates through SMS.</p>
                        </div>
                        <input
                            type="checkbox"
                            name="smsNotifications"
                            checked={settings.smsNotifications}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>Health updates</h3>
                            <p>Receive general healthcare information and updates.</p>
                        </div>
                        <input
                            type="checkbox"
                            name="healthUpdates"
                            checked={settings.healthUpdates}
                            onChange={handleChange}
                        />
                    </div>
                </section>

                <section className="settings-section">
                    <div className="settings-section-heading">
                        <i className="fa-solid fa-shield-halved"></i>
                        <div>
                            <h2>Privacy</h2>
                            <p>Manage your account privacy preferences.</p>
                        </div>
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>Profile visibility</h3>
                            <p>Allow your profile to be visible to relevant healthcare providers.</p>
                        </div>
                        <input
                            type="checkbox"
                            name="profileVisibility"
                            checked={settings.profileVisibility}
                            onChange={handleChange}
                        />
                    </div>
                </section>

                <div className="settings-actions">
                    <button type="submit" className="button">
                        <i className="fa-solid fa-floppy-disk"></i>
                        Save Changes
                    </button>
                </div>

            </form>
        </div>
    );
}

export default Settings;