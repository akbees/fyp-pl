import { Outlet } from "react-router";
import Footer from "../components/footer/Footer";
import MainNavbar from "../components/navbar/MainNavbar";
import StyledContent from "../theme/StyledContent";

const MainLayout = () => {
  return (
    <>
      <MainNavbar />

      <StyledContent>
        <Outlet />
      </StyledContent>

      <Footer />
    </>
  );
};

export default MainLayout;
