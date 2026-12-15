import { useState } from 'react';

function HealthJournal() {
    const [entries, setEntries] = useState([]);

    const [formData, setFormData] = useState({
        title: '',
        category: 'General wellbeing',
        date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    const [showForm, setShowForm] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const newEntry = {
            id: Date.now(),
            ...formData,
        };

        setEntries([newEntry, ...entries]);

        setFormData({
            title: '',
            category: 'General wellbeing',
            date: new Date().toISOString().split('T')[0],
            notes: '',
        });

        setShowForm(false);
    };

    return (
        <div className="patient-dashboard">
            <div className="dashboard-header">
                <div>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>Health Journal</h1>
                    <p>Keep a personal record of your health observations.</p>
                </div>

                <button
                    className="button"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Add Entry
                </button>
            </div>

            {showForm && (
                <form className="journal-form" onSubmit={handleSubmit}>
                    <h3>New Journal Entry</h3>

                    <div className="field-group">
                        <label htmlFor="journal-title">Entry title</label>
                        <input
                            id="journal-title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. General health update"
                            required
                        />
                    </div>

                    <div className="journal-form-row">
                        <div className="field-group">
                            <label htmlFor="journal-category">Category</label>
                            <select
                                id="journal-category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option>General wellbeing</option>
                                <option>Symptoms</option>
                                <option>Medication notes</option>
                                <option>Medical visit</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="field-group">
                            <label htmlFor="journal-date">Date</label>
                            <input
                                id="journal-date"
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="field-group">
                        <label htmlFor="journal-notes">Notes</label>
                        <textarea
                            id="journal-notes"
                            name="notes"
                            rows="4"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Write your observations here..."
                            required
                        />
                    </div>

                    <div className="journal-form-actions">
                        <button
                            type="button"
                            className="button button-outline"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="button">
                            Save Entry
                        </button>
                    </div>
                </form>
            )}

            <div className="journal-content">
                <div className="journal-section-heading">
                    <div>
                        <h2>Your Entries</h2>
                        <p>Your personal health journal records.</p>
                    </div>
                    <span>{entries.length} entries</span>
                </div>

                {entries.length === 0 ? (
                    <div className="empty-appointments">
                        <i className="fa-solid fa-book-medical"></i>
                        <h3>No journal entries yet</h3>
                        <p>
                            Your health observations will appear here
                            when you add your first entry.
                        </p>
                    </div>
                ) : (
                    <div className="journal-entries">
                        {entries.map((entry) => (
                            <article className="journal-entry" key={entry.id}>
                                <div className="journal-entry-icon">
                                    <i className="fa-solid fa-notes-medical"></i>
                                </div>

                                <div className="journal-entry-content">
                                    <span className="journal-category">
                                        {entry.category}
                                    </span>
                                    <h3>{entry.title}</h3>
                                    <p>{entry.notes}</p>
                                    <span className="journal-entry-date">
                                        <i className="fa-regular fa-calendar"></i>
                                        {' '}{entry.date}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default HealthJournal;