import {

    Pie,
    Bar

} from 'react-chartjs-2';

import {

    Chart as ChartJS,

    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend

} from 'chart.js';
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
import AdminLayout from '../layouts/AdminLayout';
ChartJS.register(

    ArcElement,

    CategoryScale,
    LinearScale,
    BarElement,

    Tooltip,
    Legend
);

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

    const pieData = {

    labels: [

        'Completed',

        'Pending',

        'In Progress'
    ],

    datasets: [

        {

            data: [

                tasks.filter(
                    t => t.status === 'Completed'
                ).length,

                tasks.filter(
                    t => t.status === 'Pending'
                ).length,

                tasks.filter(
                    t => t.status === 'In Progress'
                ).length
            ],

            backgroundColor: [

                '#10b981', // Green

                '#f59e0b', // Orange

                '#3b82f6'  // Blue

            ],

            borderWidth: 2
        }
    ]
};
const priorityData = {

    labels: [

        'High',

        'Medium',

        'Low'
    ],

    datasets: [

        {

            label: 'Tasks',

            data: [

                tasks.filter(
                    t => t.priority === 'High'
                ).length,

                tasks.filter(
                    t => t.priority === 'Medium'
                ).length,

                tasks.filter(
                    t => t.priority === 'Low'
                ).length
            ],

            backgroundColor: [

                '#ef4444', // Red

                '#f59e0b', // Orange

                '#10b981'  // Green

            ]
        }
    ]
};


   return (

<AdminLayout>

<div className="dashboard-container">

    <h2 className="dashboard-title">

        <FaHome /> Dashboard

    </h2>

    {/* Statistics Cards */}

    <div className="row g-4">

        <div className="col-md-3">

            <div className="dashboard-card blue-card">

                <h5>

                    <FaUsers />

                    {' '}Employees

                </h5>

                <h1>

                    {employees.length}

                </h1>

            </div>

        </div>


        <div className="col-md-3">

            <div className="dashboard-card green-card">

                <h5>

                    <FaTasks />

                    {' '}Tasks

                </h5>

                <h1>

                    {tasks.length}

                </h1>

            </div>

        </div>


        <div className="col-md-3">

            <div className="dashboard-card yellow-card">

                <h5>

                    <FaClock />

                    {' '}Pending

                </h5>

                <h1>

                    {pendingTasks}

                </h1>

            </div>

        </div>


        <div className="col-md-3">

            <div className="dashboard-card red-card">

                <h5>

                    <FaCheckCircle />

                    {' '}Completed

                </h5>

                <h1>

                    {completedTasks}

                </h1>

            </div>

        </div>

    </div>


    {/* Charts Section */}

    <div className="row mt-5">

        <div className="col-md-6">

            <div className="card p-4">

                <h4>

                    Task Status Overview

                </h4>

                <Pie data={pieData} />

            </div>

        </div>


        <div className="col-md-6">

            <div className="card p-4">

                <h4>

                    Task Priority Overview

                </h4>

                <Bar data={priorityData} />

            </div>

        </div>

    </div>

</div>

</AdminLayout>

);
}

export default Dashboard;