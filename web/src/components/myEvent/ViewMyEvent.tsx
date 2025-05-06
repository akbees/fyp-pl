import { NavLink } from "react-router";

const ViewMyEvent = () => {
  return (
    <>
      <div>Organizer's events View</div>
      <NavLink to="/event">Back to Events</NavLink>
    </>
  );
};

export default ViewMyEvent;
