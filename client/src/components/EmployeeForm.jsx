import React, {

    useState

} from 'react';

import API from '../services/api';


function EmployeeForm() {

    const [formData, setFormData] =
    useState({

        full_name: '',
        email: '',
        department: '',
        designation: ''
    });


    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response =
            await API.post('/employees',formData);

            console.log(response.data);

            alert('Employee Added Successfully');

            setFormData({

                full_name: '',
                email: '',
                department: '',
                designation: ''
            });
            
        }
        catch(error){

            console.log(error);

            alert('Failed to Add Employee');
        }
    };


    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                className="form-control mb-2"
                value={formData.full_name}
                onChange={handleChange}
            />


            <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-2"
                value={formData.email}
                onChange={handleChange}
            />


            <input
                type="text"
                name="department"
                placeholder="Department"
                className="form-control mb-2"
                value={formData.department}
                onChange={handleChange}
            />


            <input
                type="text"
                name="designation"
                placeholder="Designation"
                className="form-control mb-2"
                value={formData.designation}
                onChange={handleChange}
            />


            <button
                type="submit"
                className="btn btn-primary"
            >

                Add Employee

            </button>

        </form>
    );
}

export default EmployeeForm;