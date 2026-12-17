const deletebtn = async (email, setEmployees) => {
    try {
        const response = await fetch(
            `http://localhost:3000/employee/${encodeURIComponent(email)}`,
            { method: 'DELETE' }
        );

        const data = await response.json();

        if (response.ok) {
            setEmployees((prevEmployees) =>
                prevEmployees.filter((employee) => employee.email !== email)
            );
            alert('Employee deleted successfully');
        } else {
            alert(data.message || 'Unable to delete employee');
        }
    } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Unable to connect to the server');
    }
};

export default deletebtn;
