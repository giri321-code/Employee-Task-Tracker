import EmployeeForm
from '../components/EmployeeForm';

import EmployeeList
from '../components/EmployeeList';


function Employees() {

    return (

        <div className="container mt-4">

            <h2>Employees</h2>

            <EmployeeForm />

            <hr />

            <EmployeeList />

        </div>
    );
}

export default Employees;