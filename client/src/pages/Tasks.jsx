import TaskForm
from '../components/TaskForm';

import TaskList
from '../components/TaskList';

import AdminLayout from '../layouts/AdminLayout';

function Tasks() {

    return (
        <AdminLayout>

        <div className="container mt-4">

            <h2>Tasks</h2>

            <TaskForm />

            <hr />

            <TaskList />

        </div>
        </AdminLayout>
    );
}

export default Tasks;