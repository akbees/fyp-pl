import { createBrowserRouter } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import Login from "../components/Auth/Login";
import SignUpMember from "../components/Auth/SignUpOrganizer";
import SignUpOrganizer from "../components/Auth/SignUpOrganizer";
import ResetPassword from "../components/Auth/ResetPassword";
import MainLayout from "../layout/MainLayout";
import Home from "../components/home/Home";
import ContactUs from "../components/home/ContactUs";
import AboutUs from "../components/home/AboutUs";
import Account from "../components/account/Account";
import UpdateAccount from "../components/account/UpdateAccount";
import DeleteAccount from "../components/account/DeleteAccount";
import EventList from "../components/event/EventList";
import EventDetail from "../components/event/EventDetail";
import EventBooking from "../components/event/EventBooking";
import MyEvent from "../components/myEvent/MyEvent";
import ViewMyEvent from "../components/myEvent/ViewMyEvent";
import UpdateMyEvent from "../components/myEvent/UpdateMyEvent";
import MyBooking from "../components/myBooking/MyBooking";
import ViewMyBooking from "../components/myBooking/ViewMyBooking";
import CancelMyBooking from "../components/myBooking/CancelMyBooking";

// admin components
import AdminLayout from "../layout/AdminLayout";
import Dashboard from "../components/admin/Dashboard";
import UserList from "../components/admin/user/UserList";
import ViewUser from "../components/admin/user/ViewUser";
import UpdateUser from "../components/admin/user/UpdateUser";
import AdminEventList from "../components/admin/event/AdminEventList";
import ViewAdminEventList from "../components/admin/event/ViewAdminEventList";
import CancelledBookingList from "../components/admin/cancelledBooking/CancelledBookingList";
import ViewCancelledBooking from "../components/admin/cancelledBooking/ViewCancelledBooking";
import SystemLogList from "../components/admin/systemLog/SystemLogList";
import MuiTheme from "../components/home/MuiTheme";

export const Routes = createBrowserRouter([
  {
    // Main layout and routes
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/theme",
        Component: MuiTheme,
      },
      {
        path: "/contact-us",
        Component: ContactUs,
      },
      {
        path: "/about-us",
        Component: AboutUs,
      },
      {
        path: "/account",
        children: [
          { index: true, Component: Account },
          { path: "/account/update", Component: UpdateAccount },
          { path: "/account/delete", Component: DeleteAccount },
        ],
      },
      {
        // public access to list of events
        path: "/event",
        children: [
          { index: true, Component: EventList },
          { path: "/event/view", Component: EventDetail },
          { path: "/event/booking", Component: EventBooking },
        ],
      },
      {
        // organizer's list of events
        path: "/my-event",
        children: [
          { index: true, Component: MyEvent },
          { path: "/my-event/view", Component: ViewMyEvent },
          { path: "/my-event/booking", Component: UpdateMyEvent },
        ],
      },
      {
        // member's list of events
        path: "/my-booking",
        children: [
          { index: true, Component: MyBooking },
          { path: "/my-booking/view", Component: ViewMyBooking },
          { path: "/my-booking/cancel", Component: CancelMyBooking },
        ],
      },
    ],
  },
  {
    Component: AdminLayout,
    children: [
      {
        path: "/admin",
        children: [
          { index: true, Component: Dashboard },
          {
            path: "/admin/user",
            children: [
              { index: true, Component: UserList },
              { path: "/admin/user/view", Component: ViewUser },
              { path: "/admin/user/update", Component: UpdateUser },
            ],
          },
          {
            path: "/admin/event",
            children: [
              { index: true, Component: AdminEventList },
              { path: "/admin/event/view", Component: ViewAdminEventList },
            ],
          },
          {
            path: "/admin/cancelled-booking",
            children: [
              { index: true, Component: CancelledBookingList },
              {
                path: "/admin/cancelled-booking/view",
                Component: ViewCancelledBooking,
              },
            ],
          },
          {
            path: "/admin/log",
            children: [{ index: true, Component: SystemLogList }],
          },
        ],
      },
    ],
  },
  {
    // routes and layouts for authentications
    Component: AuthLayout,
    children: [
      { path: "/login", Component: Login },
      { path: "/signup/member", Component: SignUpMember },
      { path: "/signup/organizer", Component: SignUpOrganizer },
      { path: "/reset-password", Component: ResetPassword },
    ],
  },
]);
