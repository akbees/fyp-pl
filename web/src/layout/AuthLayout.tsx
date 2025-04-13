import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <>
      <div>Login, SignUp and Reset Password Layout</div>
      <Outlet />
    </>
  );
};

export default AuthLayout;
