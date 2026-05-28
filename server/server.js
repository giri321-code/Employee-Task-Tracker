const mysql = require('mysql2');

const db = mysql.createConnection({

    host: 'localhost',

    user: 'root',

    password: 'WJ28@krhps',

    database: 'employee_task_tracker'
});

db.connect((err) => {

    if(err){

        console.log(err);

    }
    else{

        console.log('MySQL Connected');
    }
});

const express = require('express');

const cors = require('cors');

require('dotenv').config();

const employeeRoutes =
require('./routes/employeeRoutes');

const taskRoutes =
require('./routes/taskRoutes');


const app = express();


// Middleware

app.use(cors());

app.use(express.json());


// Routes

app.use('/employees', employeeRoutes);

app.use('/tasks', taskRoutes);


// Test Route

app.get('/', (req, res) => {

    res.send('Backend Running');
});


// Server

app.listen(5000, () => {

    console.log('Server Running on Port 5000');
});