import React from "react";
import { createBrowserRouter } from "react-router";
import Account from "../components/account/Account";
import MyBooking from "../components/booking/MyBooking";
import EventList from "../components/event/EventList";
import Home from "../components/home/Home";
import EventDetail from "../components/event/EventDetail";
import EventBooking from "../components/event/EventBooking";
import MainLayout from "../layout/MainLayout";
import Login from "../components/form/Login";
import AuthLayout from "../layout/AuthLayout";
import SignUp from "../components/form/SignUp";
import ResetPassword from "../components/form/ResetPassword";

export const Routes = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/event",
        children: [
          { index: true, Component: EventList },
          { path: "/event/view", Component: EventDetail },
          { path: "/event/booking", Component: EventBooking },
        ],
      },
      {
        path: "/booking",
        children: [{ index: true, Component: MyBooking }],
      },
      {
        path: "/account",
        children: [{ index: true, Component: Account }],
      },
    ],
  },
  {
    Component: AuthLayout,
    children: [
      { path: "/login", Component: Login },
      { path: "/signup", Component: SignUp },
      { path: "/reset-password", Component: ResetPassword },
    ],
  },
]);
