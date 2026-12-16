import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

function HealthJournal() {
    const [entries, setEntries] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        category: 'General wellbeing',
        date: new Date().toLocaleDateString('en-CA'),
        notes: '',
    });

    // Load saved journal entries
    const fetchEntries = async () => {
        try {
            setError('');
            const data = await apiRequest('journal/');

            setEntries(data.map((item) => {
                const parts = item.entry.split('\n\n');
                const categoryLine = parts[0] || '';

                return {
                    id: item.id,
                    title: item.title,
                    date: item.entry_date,
                    category: categoryLine.startsWith('Category: ')
                        ? categoryLine.replace('Category: ', '')
                        : 'General wellbeing',
                    notes: categoryLine.startsWith('Category: ')
                        ? parts.slice(1).join('\n\n')
                        : item.entry,
                };
            }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    // Save a new journal entry
    const handleSubmit = async (event) => {
        event.preventDefault();

        setIsSubmitting(true);
        setError('');

        try {
            await apiRequest('journal/', {
                method: 'POST',
                body: JSON.stringify({
                    title: formData.title,
                    entry: `Category: ${formData.category}\n\n${formData.notes}`,
                    entry_date: formData.date,
                }),
            });

            setFormData({
                title: '',
                category: 'General wellbeing',
                date: new Date().toLocaleDateString('en-CA'),
                notes: '',
            });

            setShowForm(false);
            await fetchEntries();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Delete a journal entry
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this journal entry?'
        );

        if (!confirmed) return;

        try {
            setError('');

            await apiRequest(`journal/${id}/`, {
                method: 'DELETE',
            });

            setEntries((previousEntries) =>
                previousEntries.filter((entry) => entry.id !== id)
            );
        } catch (err) {
            setError(err.message);
        }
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
                    type="button"
                    className="button"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Add Entry
                </button>
            </div>

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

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
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="button"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Saving...' : 'Save Entry'}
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

                {loading ? (
                    <p>Loading your journal entries...</p>
                ) : entries.length === 0 ? (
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

                                    <button
                                        type="button"
                                        className="button button-outline"
                                        onClick={() => handleDelete(entry.id)}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                        Delete
                                    </button>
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