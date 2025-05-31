import { Outlet } from "react-router";
import Footer from "../components/footer/Footer";
import MainNavbar from "../components/navbar/MainNavbar";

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
