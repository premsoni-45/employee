import { useState } from 'react';
import './AddEmployee.css';

function UpdateEmployee({ employee, onClose, onEmployeeUpdated }) {
    const [formData, setFormData] = useState({
        name: employee.name ?? '',
        email: employee.email ?? '',
        number: employee.number ?? '',
        age: employee.age ?? '',
        position: employee.position ?? '',
        department: employee.department ?? '',
        salary: employee.salary ?? '',
        address: employee.address ?? '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch(
                `http://localhost:3000/employee/${encodeURIComponent(employee.email)}`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...formData,
                        number: Number(formData.number),
                        age: Number(formData.age),
                        salary: Number(formData.salary),
                    }),
                }
            );

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.message || 'Employee update nahi ho paya.');
            }

            onEmployeeUpdated({ ...employee, ...formData,
                number: Number(formData.number),
                age: Number(formData.age),
                salary: Number(formData.salary),
            });
            onClose();
        } catch (requestError) {
            setError(requestError.message || 'Server se connect nahi ho paya.');
        } finally {
            setLoading(false);
        }
    };

    const fields = [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'number', label: 'Mobile Number', type: 'number' },
        { name: 'age', label: 'Age', type: 'number' },
        { name: 'position', label: 'Position', type: 'text' },
        { name: 'department', label: 'Department', type: 'text' },
        { name: 'salary', label: 'Salary', type: 'number' },
        { name: 'address', label: 'Address', type: 'text' },
    ];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="employee-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="update-employee-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <h2 id="update-employee-title">Update Employee</h2>
                    <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        {fields.map(({ name, label, type }) => (
                            <div className="form-group" key={name}>
                                <label htmlFor={`update-${name}`}>{label}</label>
                                <input
                                    id={`update-${name}`}
                                    type={type}
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        ))}
                    </div>

                    {error && <p role="alert" className="update-error">{error}</p>}

                    <div className="modal-actions">
                        <button type="button" className="cancel-btn" onClick={onClose} disabled={loading}>
                            Cancel
                        </button>
                        <button type="submit" className="submit-btn" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UpdateEmployee;
