import { useContext } from "react";
import { AuthContext } from "../../service/AuthProvider";

const AboutUs = () => {
  const { isLoggedIn, username, role } = useContext(AuthContext);
  return (
    <>
      <div>About Us page</div>
      <div>{"is logged in: " + isLoggedIn}</div>
      <div>{"username: " + username}</div>
      <div>{"role no: " + role}</div>
    </>
  );
};

export default AboutUs;
