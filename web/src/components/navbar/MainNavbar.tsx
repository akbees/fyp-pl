import { NavLink } from "react-router";
import logo from "./../../assets/images/logo.png";
import "./MainNavbar.css";

const MainNavbar = () => {
  return (
    <>
      <nav>
        <img src={logo} alt="Logo" className="navLogo" />
      </nav>
      <div>Navbar</div>
      <NavLink to="/event">Event</NavLink>
      <br />
      <NavLink to="/booking">Booking</NavLink>
      <br />
      <NavLink to="/account">Account</NavLink>
      <br />
      <NavLink to="/login">Login</NavLink>
      <br />
      <br />
    </>
  );
};

export default MainNavbar;
