import React, {

    useEffect,
    useState

} from 'react';

import API from '../services/api';

import {

    FaTrash

} from 'react-icons/fa';


function TaskList() {

    const [currentPage, setCurrentPage] =
    useState(1);
    
    const tasksPerPage = 5;

    const [search, setSearch] =
    useState('');
    
    const [statusFilter, setStatusFilter] =
    useState('');

    const [tasks, setTasks] =
    useState([]);


    useEffect(() => {

        fetchTasks();

    }, []);

    const indexOfLastTask =
    currentPage * tasksPerPage;
    
    const indexOfFirstTask =
    indexOfLastTask - tasksPerPage;
    
    const currentTasks =
    tasks.slice(
    indexOfFirstTask,
    indexOfLastTask
);


    const fetchTasks = async () => {

        try {

            const response =
            await API.get('/tasks');

            setTasks(response.data);

        }
        catch(error){

            console.log(error);
        }
    };


    const deleteTask = async (id) => {

        try{

            await API.delete(`/tasks/${id}`);

            fetchTasks();

        }
        catch(error){

            console.log(error);
        }
    };

    const filteredTasks =

tasks

.filter((task)=>

    task.title
    .toLowerCase()
    .includes(search.toLowerCase())
)

.filter((task)=>

    statusFilter === ''

    ||

    task.status === statusFilter
);


    return (

        

        <div className="table-responsive">

        <h2>
            Task List
        </h2>

        <div className="row mb-3">

    <div className="col-md-6">

        <input
            type="text"
            placeholder="Search Task"
            className="form-control"
            onChange={(e)=>
            setSearch(e.target.value)}
        />

    </div>


    <div className="col-md-6">

        <select
            className="form-control"
            onChange={(e)=>
            setStatusFilter(e.target.value)}
        >

            <option value="">
                All Status
            </option>

            <option value="Pending">
                Pending
            </option>

            <option value="Completed">
                Completed
            </option>

            <option value="In Progress">
                In Progress
            </option>

        </select>

    </div>

</div>

            <table className="table table-hover table-bordered mt-4">

                <thead className="table-dark">

                    <tr>

                        <th>Task ID</th>

                        <th>Title</th>

                        <th>Description</th>

                        <th>Priority</th>

                        <th>Status</th>

                        <th>Employee</th>

                        <th>Due Date</th>

                        <th>Created At</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        currentTasks.filter((task) =>
                            task.title
                        .toLowerCase()
    .includes(search.toLowerCase())
)

.filter((task)=>

    statusFilter === ''

    ||

    task.status === statusFilter
)

.map((task) => (

                            <tr key={task.task_id}>

                                <td>
                                    {task.task_id}
                                </td>

                                <td>
                                    {task.title}
                                </td>

                                <td>
                                    {task.description}
                                </td>

                                <td>

                                    <span
                                        className={`badge ${
                                            task.priority === 'High'
                                            ? 'bg-danger'
                                            : task.priority === 'Medium'
                                            ? 'bg-warning text-dark'
                                            : 'bg-success'
                                        }`}
                                    >

                                        {task.priority}

                                    </span>

                                </td>

                                <td>

                                    <span
                                        className={`badge ${
                                            task.status === 'Completed'
                                            ? 'bg-success'
                                            : task.status === 'Pending'
                                            ? 'bg-warning text-dark'
                                            : 'bg-primary'
                                        }`}
                                    >

                                        {task.status}

                                    </span>

                                </td>

                                <td>
                                    {task.full_name}
                                </td>

                                <td>
                                    {
                                    new Date(task.due_date)
                                    .toLocaleDateString()
                                    }
                                </td>
                                <td>
                                    {
                                    new Date(task.created_at)
                                    .toLocaleString()
                                    }
                                </td>

                                <td>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                        deleteTask(task.task_id)}
                                    >

                                        <FaTrash />

                                    </button>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

            <div className="d-flex gap-2 mt-3">

    <button
        className="btn btn-primary"
        onClick={() =>
        setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
    >

        Previous

    </button>


    <button
        className="btn btn-primary"
        onClick={() =>
        setCurrentPage(currentPage + 1)}
    >

        Next

    </button>

</div>

        </div>
    );
}

export default TaskList;