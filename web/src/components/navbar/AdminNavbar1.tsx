import { NavLink } from "react-router";
import logo from "./../../assets/images/logo.png";
import "./MainNavbar.css";
import { FaCircleUser } from "react-icons/fa6";
import { useState } from "react";

const MainNavbar = () => {
  // const [isVisible, setIsVisible] = useState(false);

  const dropdownHandler = () => {
    setIsVisible((prev: boolean) => !prev);
  };

  return (
    <>
      <nav className="navbar">
        <NavLink to="/admin">
          <img src={logo} alt="Logo" className="navLogo" />
        </NavLink>

        <ul className="linkList">
          <li>
            <NavLink to="/admin/user" className="navLink">
              Users
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/event" className="navLink">
              Events
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/cancelled-booking" className="navLink">
              Cancelled Booking
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/log" className="navLink">
              Logs
            </NavLink>
          </li>
        </ul>

        <div className="navButton">
          <div
            className="btnUserDropdown"
            onMouseEnter={dropdownHandler}
            // mouse hover events by onMouseEnter and onMouseLeave
            onMouseLeave={dropdownHandler}
          >
            <FaCircleUser />
            {isVisible ? (
              <ul className="userDropdown darkBg">
                <li>
                  <NavLink to="/account" className="userDropdownList">
                    My Account
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/login" className="userDropdownList">
                    Login
                  </NavLink>
                </li>
              </ul>
            ) : null}
          </div>
        </div>
      </nav>
    </>
  );
};

export default MainNavbar;
