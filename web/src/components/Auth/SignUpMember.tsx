import { NavLink } from "react-router";

const SignUpMember = () => {
  return (
    <>
      <div>Member Sign Up Page</div>
      <NavLink to="/signup/organizer">Organizer Sign Up</NavLink>
      <NavLink to="/login">Back to Login</NavLink>
    </>
  );
};

export default SignUpMember;
