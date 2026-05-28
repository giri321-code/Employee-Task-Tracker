import React, {

    useEffect,
    useState

} from 'react';

import API from '../services/api';

import {

    FaHome,
    FaUsers,
    FaTasks,
    FaClock,
    FaCheckCircle

} from 'react-icons/fa';


function Dashboard() {

    const [employees, setEmployees] =
    useState([]);

    const [tasks, setTasks] =
    useState([]);


    useEffect(() => {

        fetchData();

    }, []);


    const fetchData = async () => {

        try{

            const empRes =
            await API.get('/employees');

            const taskRes =
            await API.get('/tasks');

            setEmployees(empRes.data);

            setTasks(taskRes.data);

        }
        catch(error){

            console.log(error);
        }
    };


    const completedTasks =
    tasks.filter(
        task => task.status === 'Completed'
    ).length;


    const pendingTasks =
    tasks.filter(
        task => task.status === 'Pending'
    ).length;


    return (

        <div className="dashboard-container">

            <h2 className="dashboard-title">

                <FaHome /> Dashboard

            </h2>

            <div className="row g-4">

                <div className="col-md-3 col-sm-6">

                    <div className="dashboard-card blue-card">

                        <div>

                            <h5>

                                <FaUsers /> Employees

                            </h5>

                            <h1>
                                {employees.length}
                            </h1>

                        </div>

                    </div>

                </div>


                <div className="col-md-3 col-sm-6">

                    <div className="dashboard-card green-card">

                        <div>

                            <h5>

                                <FaTasks /> Tasks

                            </h5>

                            <h1>
                                {tasks.length}
                            </h1>

                        </div>

                    </div>

                </div>


                <div className="col-md-3 col-sm-6">

                    <div className="dashboard-card yellow-card">

                        <div>

                            <h5>

                                <FaClock /> Pending

                            </h5>

                            <h1>
                                {pendingTasks}
                            </h1>

                        </div>

                    </div>

                </div>


                <div className="col-md-3 col-sm-6">

                    <div className="dashboard-card red-card">

                        <div>

                            <h5>

                                <FaCheckCircle /> Completed

                            </h5>

                            <h1>
                                {completedTasks}
                            </h1>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;