import React from 'react';

import {

    FaTasks

} from 'react-icons/fa';


function Navbar() {

    const handleLogout = () => {

        localStorage.removeItem('token');

        window.location.href = '/';
    };


    return (

        <nav className="custom-navbar">

            {/* LEFT SIDE */}

            <h3 className="text-white m-0">

                <FaTasks />

                {' '}Employee Task Tracker

            </h3>


            {/* RIGHT SIDE */}

            <button

                className="btn btn-danger"

                onClick={handleLogout}
            >

                Logout

            </button>

        </nav>
    );
}

export default Navbar;