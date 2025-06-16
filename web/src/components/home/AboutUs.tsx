import { useContext } from "react";
import { AuthContext } from "../../service/AuthProvider";

const AboutUs = () => {
  const { isLoggedIn, userData } = useContext(AuthContext);
  return (
    <>
      <div>About Us page</div>
      <div>{"is logged in: " + isLoggedIn}</div>
      <div>{"username: " + userData.username}</div>
      <div>{"role no: " + userData.role}</div>
    </>
  );
};

export default AboutUs;
