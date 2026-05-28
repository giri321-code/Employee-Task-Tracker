import React, {

    useState

} from 'react';

import {

    FaUserShield

} from 'react-icons/fa';

import { useNavigate } from 'react-router-dom';


function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] =
    useState({

        username: '',
        password: ''
    });


    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = (e) => {

    e.preventDefault();

    if(

        formData.username === 'admin'

        &&

        formData.password === 'admin123'

    ){

        localStorage.setItem(

            'token',

            'admin-token-123'
        );

        navigate('/dashboard');
    }
    else{

        alert('Invalid Credentials');
    }
};


    return (

        <div className="login-container">

            <form
                className="login-form"
                onSubmit={handleSubmit}
            >

                <div className="text-center mb-4">

                    <FaUserShield
                        size={60}
                        color="#2563eb"
                    />

                    <h2 className="mt-3">

                        Admin Login

                    </h2>

                </div>


                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    className="form-control mb-3"
                    onChange={handleChange}
                />


                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control mb-3"
                    onChange={handleChange}
                />


                <button
                    className="btn btn-primary w-100"
                >

                    Login

                </button>

            </form>

        </div>
    );
}

export default Login;