
import './table.css';
import { useEffect, useState } from 'react';
import deletebtn from './employee-del.jsx';
import UpdateEmployee from './update-employee.jsx';

function Table() {

    const [users, setUsers] = useState([]);
    const [employeeToUpdate, setEmployeeToUpdate] = useState(null);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    useEffect(() => {

        const fetchdata = async () => {
            try {
                const response = await fetch('http://localhost:3000/employee');

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const data = await response.json();

                console.log("API Response:", data);

                setUsers(Array.isArray(data) ? data : data.employees || []);

            } catch (error) {
                console.log("Error fetching data:", error);
            }
        };

        fetchdata();

    }, []);

    // Total pages
    const totalPages = Math.ceil(users.length / itemsPerPage);

    // Current page indexes
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    // Current page users
    const currentUsers = users.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    // Page change function
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Items per page change
    const handleItemsPerPage = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    // Keep current page valid after deleting
    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setCurrentPage(totalPages);
        }

        if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [totalPages, currentPage]);

    return (
        <div className="table-container">

            <div className="container">

                <table className="employee-table">

                    <thead>
                        <tr>
                            <th>Serial No.</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile no.</th>
                            <th>Age</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Address</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {currentUsers.length > 0 ? (

                            currentUsers.map((user, index) => (

                                <tr className="table" key={user._id}>
                                    
                                    <td>{indexOfFirstItem + index + 1}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.number}</td>
                                    <td>{user.id}</td>
                                    <td>{user.position}</td>
                                    <td>{user.department}</td>
                                    <td>₹{user.salary}</td>
                                    <td>{user.address}</td>

                                    <td>
                                        <div className="update-and-delete">

                                            <button
                                                className="delete-btn"
                                                type="button"
                                                onClick={() => deletebtn(user.email, setUsers)}
                                            >
                                                Delete
                                            </button>

                                            <button
                                                className="update-btn"
                                                type="button"
                                                onClick={() => setEmployeeToUpdate(user)}
                                            >
                                                Update
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="10">No Users Found</td>
                            </tr>

                        )}

                    </tbody>

                </table>

                {/* Pagination Section */}

                <div className="pagination-container">

                    <div className="show-entries">

                        <label>Show entries:</label>

                        <select
                            value={itemsPerPage}
                            onChange={handleItemsPerPage}
                        >
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="50">50</option>
                        </select>

                    </div>

                    <div className="pagination-info">

                        Showing {users.length === 0 ? 0 : indexOfFirstItem + 1}
                        {' - '}
                        {Math.min(indexOfLastItem, users.length)}
                        {' of '}
                        {users.length} employees

                    </div>

                    <div className="pagination">

                        <button
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            Previous
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => (

                                <button
                                    key={index}
                                    className={currentPage === index + 1 ? 'active' : ''}
                                    onClick={() => handlePageChange(index + 1)}
                                >
                                    {index + 1}
                                </button>

                            )
                        )}

                        <button
                            disabled={currentPage === totalPages || totalPages === 0}
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Next
                        </button>

                    </div>

                </div>

            </div>

            {/* Update Popup */}

            {employeeToUpdate && (

                <UpdateEmployee
                    employee={employeeToUpdate}
                    onClose={() => setEmployeeToUpdate(null)}
                    onEmployeeUpdated={(updatedEmployee) => {

                        setUsers((currentUsers) =>
                            currentUsers.map((user) =>
                                user.email === employeeToUpdate.email
                                    ? updatedEmployee
                                    : user
                            )
                        );

                    }}
                />

            )}

        </div>
    );
}

export default Table;
