import AdminNavbar from "../components/navbar/AdminNavbar";
import { Outlet } from "react-router";
import StyledContent from "../theme/StyledContent";

const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />

      <StyledContent>
        <Outlet />
      </StyledContent>
    </>
  );
};

export default AdminLayout;
