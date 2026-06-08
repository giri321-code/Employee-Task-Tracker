import EmployeeForm
from '../components/EmployeeForm';

import EmployeeList
from '../components/EmployeeList';

import AdminLayout from '../layouts/AdminLayout';


function Employees() {

    return (
        <AdminLayout>

        <div className="container mt-4">

            <h2>Employees</h2>

            <EmployeeForm />

            <hr />

            <EmployeeList />

        </div>
        </AdminLayout>
    );
}

export default Employees;