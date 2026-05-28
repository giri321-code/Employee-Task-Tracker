const mysql = require('mysql2');

const db = mysql.createConnection({

    host: 'localhost',

    user: 'root',

    password: 'WJ28@krhps',

    database: 'employee_task_tracker'
});


// GET Tasks

exports.getTasks = (req, res) => {

    const sql = `
    SELECT

        tasks.task_id,
        tasks.title,
        tasks.description,
        tasks.priority,
        tasks.status,
        tasks.due_date,
        tasks.created_at,

        employees.full_name

    FROM tasks

    LEFT JOIN employees

    ON tasks.assigned_employee =
    employees.employee_id
`;

    db.query(sql, (err, result) => {

        if(err){

            res.status(500).json(err);
        }
        else{

            res.json(result);
        }
    });
};



// ADD Task

exports.addTask = (req, res) => {

    const {

        title,
        description,
        priority,
        status,
        assigned_employee,
        due_date

    } = req.body;

    const sql = `
        INSERT INTO tasks

        (
            title,
            description,
            priority,
            status,
            assigned_employee,
            due_date
        )

        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(

        sql,

        [
            title,
            description,
            priority,
            status,
            assigned_employee,
            due_date
        ],

        (err, result) => {

            if(err){

                res.status(500).json(err);
            }
            else{

                res.json({

                    message: 'Task Added Successfully'
                });
            }
        }
    );
};



// UPDATE Task

exports.updateTask = (req, res) => {

    const id = req.params.id;

    const {

        title,
        description,
        priority,
        status,
        assigned_employee,
        due_date

    } = req.body;

    const sql = `
        UPDATE tasks

        SET

        title = ?,
        description = ?,
        priority = ?,
        status = ?,
        assigned_employee = ?,
        due_date = ?

        WHERE task_id = ?
    `;

    db.query(

        sql,

        [
            title,
            description,
            priority,
            status,
            assigned_employee,
            due_date,
            id
        ],

        (err, result) => {

            if(err){

                res.status(500).json(err);
            }
            else{

                res.json({

                    message: 'Task Updated Successfully'
                });
            }
        }
    );
};



// DELETE Task

exports.deleteTask = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM tasks
        WHERE task_id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if(err){

            res.status(500).json(err);
        }
        else{

            res.json({

                message: 'Task Deleted Successfully'
            });
        }
    });
};