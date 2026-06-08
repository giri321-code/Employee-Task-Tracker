import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function AdminLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div
          className="content-wrapper p-4"
          style={{
            minHeight: '100vh',
            width: '100%'
          }}
        >
          {children}
        </div>

      </div>
    </>
  );
}

export default AdminLayout;