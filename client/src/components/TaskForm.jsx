import React, {

    useEffect,
    useState

} from 'react';

import API from '../services/api';


function TaskForm() {

    const [employees, setEmployees] =
    useState([]);

    const [formData, setFormData] =
    useState({

        title: '',
        description: '',
        priority: 'Low',
        status: 'Pending',
        assigned_employee: '',
        due_date: ''
    });


    useEffect(() => {

        fetchEmployees();

    }, []);


    const fetchEmployees = async () => {

        const response =
        await API.get('/employees');

        setEmployees(response.data);
    };


    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {

    e.preventDefault();

    if(
        !formData.title ||
        !formData.assigned_employee
    ){

        alert('Please fill required fields');

        return;
    }

    try{

        await API.post('/tasks', formData);

        alert('Task Added');

    }
    catch(error){

        console.log(error);
    }
};

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="title"
                placeholder="Task Title"
                className="form-control mb-2"
                onChange={handleChange}
            />

            <textarea
                name="description"
                placeholder="Description"
                className="form-control mb-2"
                onChange={handleChange}
            />

            <select
                name="priority"
                className="form-control mb-2"
                onChange={handleChange}
            >

                <option>Low</option>
                <option>Medium</option>
                <option>High</option>

            </select>

            <select
                name="status"
                className="form-control mb-2"
                onChange={handleChange}
            >

                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>

            </select>

            <select
                name="assigned_employee"
                className="form-control mb-2"
                onChange={handleChange}
            >

                <option>Select Employee</option>

                {
                    employees.map((emp) => (

                        <option
                            key={emp.employee_id}
                            value={emp.employee_id}
                        >

                            {emp.full_name}

                        </option>
                    ))
                }

            </select>

            <input
                type="date"
                name="due_date"
                className="form-control mb-2"
                onChange={handleChange}
            />

            <button className="btn btn-success">

                Add Task

            </button>

        </form>
    );
}

export default TaskForm;