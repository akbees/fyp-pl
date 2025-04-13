import React from "react";
import { NavLink } from "react-router";

const EventList = () => {
  return (
    <>
      <div>List of Event</div>
      <NavLink to="/event/view">View Event</NavLink>
      <br />
      <NavLink to="/event/booking">Book Event</NavLink>
      <br />
    </>
  );
};

export default EventList;
