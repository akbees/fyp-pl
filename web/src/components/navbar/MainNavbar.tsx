import React from "react";
import { NavLink } from "react-router";

const MainNavbar = () => {
  return (
    <>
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
