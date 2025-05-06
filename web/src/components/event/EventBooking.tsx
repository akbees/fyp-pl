import React from "react";
import { NavLink } from "react-router";

const EventBooking = () => {
  return (
    <>
      <div>Event booking</div>
      <NavLink to="/event">Back to Events</NavLink>
    </>
  );
};

export default EventBooking;
