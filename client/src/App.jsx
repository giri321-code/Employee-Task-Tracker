import ProtectedRoute
from './components/ProtectedRoute';
import {

  BrowserRouter,
  Routes,
  Route

} from 'react-router-dom';

import Login from './pages/Login';

import Navbar from './components/Navbar';

import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';

import Employees from './pages/Employees';

import Tasks from './pages/Tasks';


function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <div className="app-layout">

    <div className="sidebar-section">

        <Sidebar />

    </div>

    <div className="content-section">

        <Routes>

    <Route
        path="/"
        element={<Login />}
    />

    <Route

    path="/dashboard"

    element={

        <ProtectedRoute>

            <Dashboard />

        </ProtectedRoute>
    }
/>

   <Route

    path="/employees"

    element={

        <ProtectedRoute>

            <Employees />

        </ProtectedRoute>
    }
/>

    <Route

    path="/tasks"

    element={

        <ProtectedRoute>

            <Tasks />

        </ProtectedRoute>
    }
/>
    </Routes>

    </div>

</div>

    </BrowserRouter>
  );
}

export default App;