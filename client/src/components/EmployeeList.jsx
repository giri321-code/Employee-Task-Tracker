import React, {

    useEffect,
    useState

} from 'react';

import API from '../services/api';


function EmployeeList() {

    const [search, setSearch] =useState('');

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        fetchEmployees();

    }, []);

    const [loading, setLoading] =
useState(true);


    const fetchEmployees = async () => {

    try{

        const response =
        await API.get('/employees');

        setEmployees(response.data);
        if(loading){

    return <h3>Loading...</h3>;
}

    }
    catch(error){

    alert('Failed to fetch employees');

    console.log(error);
}
    finally{

        setLoading(false);
    }
};
    return (

        <div>

            <h3>Employee List</h3>

            <input
            type="text"
            placeholder="Search Employee"
            className="form-control mb-3"
            onChange={(e) =>
            setSearch(e.target.value)}
            />

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Created At</th>


                    </tr>

                </thead>

                <tbody>

                    {
                        employees
                        .filter((emp) =>
                            emp.full_name
                        .toLowerCase()
                        .includes(search.toLowerCase())
                    ).map((emp) => (

                            <tr key={emp.employee_id}>

                                <td>{emp.employee_id}</td>

                                <td>{emp.full_name}</td>

                                <td>{emp.email}</td>

                                <td>{emp.department}</td>

                                <td>{emp.designation}</td>

                                <td>
                                    {
                                    new Date(emp.created_at)
                                    .toLocaleString()
                                    }
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;