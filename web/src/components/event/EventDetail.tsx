import React from "react";
import { NavLink } from "react-router";

const EventDetail = () => {
  return (
    <>
      <div>Event Detail</div>
      <NavLink to="/event">Back to Events</NavLink>
    </>
  );
};

export default EventDetail;
