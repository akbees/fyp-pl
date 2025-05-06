import MainNavbar from "../components/navbar/MainNavbar";
import { Outlet } from "react-router";
import Footer from "./Footer";

const MainLayout = () => {
  return (
    <>
      <MainNavbar />

      <div className="content">
        <Outlet />
      </div>

      <Footer />
    </>
  );
};

export default MainLayout;
