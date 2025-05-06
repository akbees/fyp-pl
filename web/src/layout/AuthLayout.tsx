import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <>
      <div>Login, SignUp and Reset Password Layout</div>
      <div className="content">
        <Outlet />
      </div>
    </>
  );
};

export default AuthLayout;
