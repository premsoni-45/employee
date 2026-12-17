
import { useState } from 'react';
import './AddEmployee.css';

function AddEmployee({ onClose, onEmployeeAdded }) {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        number: '',
        age: '',
        position: '',
        department: '',
        salary: '',
        address: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await fetch(
                'http://localhost:3000/employee',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...formData,
                        number: Number(formData.number),
                        age: Number(formData.age),
                        salary: Number(formData.salary)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Employee not added');
            }

            alert('Employee Added Successfully!');

            onEmployeeAdded();
            onClose();

        } catch (error) {
            alert(error.message);
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>

            <div className="employee-modal"
                onClick={(e) => e.stopPropagation()}>

                <div className="modal-header">
                    <h2>Add New Employee</h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Name</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Mobile Number</label>
                            <input
                                type="number"
                                name="number"
                                value={formData.number}
                                onChange={handleChange}
                                placeholder="Enter mobile number"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Age</label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                placeholder="Enter age"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Position</label>
                            <input
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                placeholder="Enter position"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>
                            <input
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="Enter department"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Salary</label>
                            <input
                                type="number"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="Enter salary"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Address</label>
                            <input
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter address"
                                required
                            />
                        </div>

                    </div>

                    <div className="modal-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Adding...' : 'Add Employee'}
                        </button>

                    </div>

                </form>

            </div>
        </div>
           
    );
}

export default AddEmployee;
