const mysql = require('mysql2');

const db = mysql.createConnection({

    host: 'localhost',

    user: 'root',

    password: 'WJ28@krhps',

    database: 'employee_task_tracker'
});


// GET Employees

exports.getEmployees = (req, res) => {

    const sql = "SELECT * FROM employees";

    db.query(sql, (err, result) => {

        if(err){

            console.log(err);

            res.status(500).json(err);
        }
        else{

            res.json(result);
        }
    });
};



// ADD Employee

exports.addEmployee = (req, res) => {

    const {

        full_name,
        email,
        department,
        designation

    } = req.body;


    const sql = `

        INSERT INTO employees

        (
            full_name,
            email,
            department,
            designation
        )

        VALUES (?, ?, ?, ?)
    `;


    db.query(

        sql,

        [
            full_name,
            email,
            department,
            designation
        ],

        (err, result) => {

            if(err){

                console.log(err);

                res.status(500).json(err);
            }
            else{

                res.json({

                    message:
                    'Employee Added Successfully'
                });
            }
        }
    );
};