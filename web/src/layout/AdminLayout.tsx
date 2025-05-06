import AdminNavbar from "../components/navbar/AdminNavbar";
import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />

      <div className="content">
        <Outlet />
      </div>
    </>
  );
};

export default AdminLayout;
