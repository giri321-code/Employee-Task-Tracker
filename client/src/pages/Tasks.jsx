import TaskForm
from '../components/TaskForm';

import TaskList
from '../components/TaskList';


function Tasks() {

    return (

        <div className="container mt-4">

            <h2>Tasks</h2>

            <TaskForm />

            <hr />

            <TaskList />

        </div>
    );
}

export default Tasks;