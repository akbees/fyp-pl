import React from "react";
import { NavLink } from "react-router";

const Login = () => {
  return (
    <>
      <div>Login Page</div>
      <NavLink to="/signup">Sign Up as Member / Organizer</NavLink>
      <br />
      <NavLink to="/reset-password">Reset Password</NavLink>
    </>
  );
};

export default Login;
