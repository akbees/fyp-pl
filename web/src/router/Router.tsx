import {BrowserRouter} from 'react-router';
import AuthLayout from '../layout/AuthLayout';
import ResetPassword from '../components/Auth/resetPassword/ResetPassword';
import MainLayout from '../layout/MainLayout';
import Home from '../components/home/Home';
import ContactUs from '../components/home/ContactUs';
import AboutUs from '../components/home/AboutUs';
import Account from '../components/account/Account';
import UpdateAccount from '../components/account/UpdateAccount';
import DeleteAccount from '../components/account/DeleteAccount';
import EventList from '../components/event/EventList';
import EventDetail from '../components/event/EventDetail';
import EventBooking from '../components/event/EventBooking';
import MyEvent from '../components/myEvent/MyEvent';
import ViewMyEvent from '../components/myEvent/ViewMyEvent';
import UpdateMyEvent from '../components/myEvent/UpdateMyEvent';
import MyBooking from '../components/myBooking/MyBooking';
import ViewMyBooking from '../components/myBooking/ViewMyBooking';
import CancelMyBooking from '../components/myBooking/CancelMyBooking';

// admin components
import AdminLayout from '../layout/AdminLayout';
import Dashboard from '../components/admin/Dashboard';
import UserList from '../components/admin/user/UserList';
import ViewUser from '../components/admin/user/ViewUser';
import UpdateUser from '../components/admin/user/UpdateUser';
import AdminEventList from '../components/admin/event/AdminEventList';
import ViewAdminEventList from '../components/admin/event/ViewAdminEventList';
import SystemLogList from '../components/admin/systemLog/SystemLogList';
import MuiTheme from '../components/home/MuiTheme';
import RefundRequestList from '../components/admin/refund/RefundRequestList';
import ViewRefundRequest from '../components/admin/refund/ViewRefundRequest';
import Error404 from '../components/Error404';
import AccessDenied from '../components/AccessDenied';
import ProtectedRoute from './ProtectedRoute';

import {Routes, Route} from 'react-router';
import Login from '../components/Auth/Login';
import SignUpMember from '../components/Auth/SignUpMember';
import SignUpOrganizer from '../components/Auth/SignUpOrganizer';
import ResetPasswordProvider from '../service/ResetPasswordProvider';
import CreateMyEvent from '../components/myEvent/CreateMyEvent';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/theme" element={<MuiTheme />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/about-us" element={<AboutUs />} />

          <Route path="/account">
            <Route
              index
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER']}>
                  <Account />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/update"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER']}>
                  <UpdateAccount />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/delete"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER']}>
                  <DeleteAccount />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="/event">
            <Route index element={<EventList />} />
            <Route path="/event/view" element={<EventDetail />} />
            <Route
              path="/event/booking"
              element={
                <ProtectedRoute allowedRoles={['ROLE_MEMBER']}>
                  <EventBooking />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="/my-event">
            <Route
              index
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                  <MyEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-event/create"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                  <CreateMyEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-event/view"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                  <ViewMyEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-event/update"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                  <UpdateMyEvent />
                </ProtectedRoute>
              }
            />
            <Route path="/my-event/access-denied" element={<AccessDenied />} />
            <Route path="/my-event/*" element={<Error404 />} />
          </Route>

          <Route path="/my-booking">
            <Route
              index
              element={
                <ProtectedRoute allowedRoles={['ROLE_MEMBER']}>
                  <MyBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-booking/view"
              element={
                <ProtectedRoute allowedRoles={['ROLE_MEMBER']}>
                  <ViewMyBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-booking/cancel"
              element={
                <ProtectedRoute allowedRoles={['ROLE_MEMBER']}>
                  <CancelMyBooking />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="/access-denied" element={<AccessDenied />} />
          <Route path="/*" element={<Error404 />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin">
            <Route
              index
              element={
                <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/admin/user">
              <Route
                index
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <UserList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/user/view"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <ViewUser />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/user/update"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <UpdateUser />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="/admin/event">
              <Route
                index
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <AdminEventList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/event/view"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <ViewAdminEventList />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="/admin/refund">
              <Route
                index
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <RefundRequestList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/refund/view"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <ViewRefundRequest />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route
              path="/admin/log"
              element={
                <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                  <SystemLogList />
                </ProtectedRoute>
              }
            />
            <Route path="/admin/access-denied" element={<AccessDenied />} />
            <Route path="/admin/*" element={<Error404 />} />
          </Route>
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup/member" element={<SignUpMember />} />
          <Route path="/signup/organizer" element={<SignUpOrganizer />} />
          <Route
            path="/reset-password"
            element={
              <ResetPasswordProvider>
                <ResetPassword />
              </ResetPasswordProvider>
            }></Route>
          <Route path="/*" element={<Error404 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
