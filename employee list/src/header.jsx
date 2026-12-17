
import { useState } from 'react';
import './header.css';
import AddEmployee from './popup-form.jsx';

function Header() {

    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <header id="header">
                <div className="container-header">

                    <div className="logo">
                        <h2>Employee List</h2>
                    </div>

                    <div className="navlinks">
                        <ul className="nav">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>

                    <div className="button">
                        <button
                        className='header-button'
                            type="button"
                            onClick={() => setShowModal(true)}
                        >
                            Add Employee +
                        </button>
                    </div>

                </div>
            </header>

            {/* Popup Form */}
            {showModal && (
                <AddEmployee
                    onClose={() => setShowModal(false)}
                    onEmployeeAdded={() => window.location.reload()}
                />
            )}

        </>
    );
}

export default Header;
