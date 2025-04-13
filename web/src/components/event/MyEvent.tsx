import React from "react";
import { NavLink } from "react-router";

const MyEvent = () => {
  return (
    <>
      <div>Organizer's list of events</div>
      <NavLink to="/event">Back to Events</NavLink>
    </>
  );
};

export default MyEvent;
