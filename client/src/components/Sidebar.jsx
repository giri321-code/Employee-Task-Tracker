import React from 'react';

import { Link } from 'react-router-dom';

import {

    FaHome,
    FaUsers,
    FaTasks

} from 'react-icons/fa';


function Sidebar() {

    return (

        <div className="sidebar p-3">

            <h4 className="sidebar-title">

                Menu

            </h4>

            <ul className="list-group">

                <li className="list-group-item sidebar-item">

                    <Link to="/dashboard" className="sidebar-link">

                        <FaHome /> Dashboard

                    </Link>

                </li>


                <li className="list-group-item sidebar-item">

                    <Link
                        to="/employees"
                        className="sidebar-link"
                    >

                        <FaUsers /> Employees

                    </Link>

                </li>


                <li className="list-group-item sidebar-item">

                    <Link
                        to="/tasks"
                        className="sidebar-link"
                    >

                        <FaTasks /> Tasks

                    </Link>

                </li>

            </ul>

        </div>
    );
}

export default Sidebar;