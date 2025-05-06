import { NavLink } from "react-router";

const SignUpOrganizer = () => {
  return (
    <>
      <div>Organizer Sign Up Page</div>
      <NavLink to="/signup/member">Member Sign Up</NavLink>
      <NavLink to="/login">Back to Login</NavLink>
    </>
  );
};

export default SignUpOrganizer;
