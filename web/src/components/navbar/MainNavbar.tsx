import { NavLink } from "react-router";
import logo from "./../../assets/images/logo.png";
import "./MainNavbar.css";
import { FaCircleUser } from "react-icons/fa6";
import { useState } from "react";

const MainNavbar = () => {
  const [isVisible, setIsVisible] = useState(false);

  const dropdownHandler = () => {
    setIsVisible((prev: boolean) => !prev);
  };

  return (
    <>
      <nav className="navbar">
        {/* <nav className="navbar darkerBg"> */}
        <NavLink to="/">
          <img src={logo} alt="Logo" className="navLogo" />
        </NavLink>

        <ul className="linkList">
          <li>
            <NavLink to="/theme" className="navLink">
              theme
            </NavLink>
          </li>
          <li>
            <NavLink to="/event" className="navLink">
              event
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-booking" className="navLink">
              my booking
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-event" className="navLink">
              my event
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact-us" className="navLink">
              contact us
            </NavLink>
          </li>
          <li>
            <NavLink to="/about-us" className="navLink">
              about us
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
