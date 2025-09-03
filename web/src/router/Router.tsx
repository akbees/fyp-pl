import {lazy, useContext} from 'react';
import {BrowserRouter} from 'react-router';
import {Routes, Route} from 'react-router';
import EventService from '../service/EventService';
import {AuthContext} from '../service/AuthProvider';

const MainLayout = lazy(() => import('../layout/MainLayout'));
const Home = lazy(() => import('../components/home/Home'));
const ContactUs = lazy(() => import('../components/home/ContactUs'));
const AboutUs = lazy(() => import('../components/home/AboutUs'));
const Account = lazy(() => import('../components/account/Account'));
const UpdateAccount = lazy(() => import('../components/account/UpdateAccount'));
const EventList = lazy(() => import('../components/event/Event'));
const EventDetail = lazy(() => import('../components/event/ViewEvent'));
const EventBooking = lazy(() => import('../components/event/EventBooking'));
const MyEvent = lazy(() => import('../components/myEvent/MyEvent'));
const CreateMyEvent = lazy(() => import('../components/myEvent/CreateMyEvent'));
const ViewMyEvent = lazy(() => import('../components/myEvent/ViewMyEvent'));
const UpdateMyEvent = lazy(() => import('../components/myEvent/UpdateMyEvent'));
const MyBooking = lazy(() => import('../components/myBooking/MyBooking'));
const ViewMyBooking = lazy(() => import('../components/myBooking/ViewMyBooking'));

// admin components
const AdminLayout = lazy(() => import('../layout/AdminLayout'));
const Dashboard = lazy(() => import('../components/admin/Dashboard'));
const UserList = lazy(() => import('../components/admin/user/UserList'));
const ViewUser = lazy(() => import('../components/admin/user/ViewUser'));
const EventTypeList = lazy(() => import('../components/admin/event-type/EventTypeList'));
const EventTypeCreate = lazy(
  () => import('../components/admin/event-type/EventTypeCreate')
);
const EventTypeUpdate = lazy(
  () => import('../components/admin/event-type/EventTypeUpdate')
);
const SystemLogList = lazy(() => import('../components/admin/systemLog/SystemLogList'));
const ViewSystemLog = lazy(() => import('../components/admin/systemLog/ViewSystemLog'));
const Error404 = lazy(() => import('../components/shared/Error404'));
const AccessDenied = lazy(() => import('../components/shared/AccessDenied'));
const ProtectedRoute = lazy(() => import('./ProtectedRoute'));

const AuthLayout = lazy(() => import('../layout/AuthLayout'));
const Login = lazy(() => import('../components/Auth/Login'));
const SignUpMember = lazy(() => import('../components/Auth/SignUpMember'));
const SignUpOrganizer = lazy(() => import('../components/Auth/SignUpOrganizer'));
const ResetPasswordProvider = lazy(() => import('../service/ResetPasswordProvider'));
const ResetPassword = lazy(
  () => import('../components/Auth/resetPassword/ResetPassword')
);

const Router = () => {
  const {isLoggedIn, userData} = useContext(AuthContext);
  return (
    <BrowserRouter>
      <Routes>
        {userData.role !== 'ROLE_ADMIN' ? (
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about-us" element={<AboutUs />} />

            <Route path="/account">
              <Route
                index
                element={
                  <ProtectedRoute
                    allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER', 'ROLE_ADMIN']}>
                    <Account />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/account/update"
                element={
                  <ProtectedRoute
                    allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER', 'ROLE_ADMIN']}>
                    <UpdateAccount />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="/event">
              <Route index element={<EventList />} />
              <Route path="/event/view/:eventId" element={<EventDetail />} />
              <Route
                path="/event/book/:eventId"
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
                loader={() => EventService.getEventTypeList}
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                    <CreateMyEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-event/view/:eventId"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ORGANIZER']}>
                    <ViewMyEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-event/update/:eventId"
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
                path="/my-booking/view/:bookingId"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_MEMBER']}>
                    <ViewMyBooking />
                  </ProtectedRoute>
                }
              />
            </Route>
            <Route path="/access-denied" element={<AccessDenied />} />
            <Route path="/*" element={<Error404 />} />
          </Route>
        ) : null}

        {isLoggedIn && userData.role === 'ROLE_ADMIN' ? (
          <Route element={<AdminLayout />}>
            <Route path="/">
              <Route
                index
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="/account">
                <Route
                  index
                  element={
                    <ProtectedRoute
                      allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER', 'ROLE_ADMIN']}>
                      <Account />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/account/update"
                  element={
                    <ProtectedRoute
                      allowedRoles={['ROLE_ORGANIZER', 'ROLE_MEMBER', 'ROLE_ADMIN']}>
                      <UpdateAccount />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="/user">
                <Route
                  index
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <UserList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/user/:userId"
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <ViewUser />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="/event-type">
                <Route
                  index
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <EventTypeList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/event-type/create"
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <EventTypeCreate />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/event-type/update/:typeId"
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <EventTypeUpdate />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="/log">
                <Route
                  index
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <SystemLogList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/log/:logId"
                  element={
                    <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                      <ViewSystemLog />
                    </ProtectedRoute>
                  }
                />
              </Route>
              <Route path="/access-denied" element={<AccessDenied />} />
              <Route path="/*" element={<Error404 />} />
            </Route>
          </Route>
        ) : null}

        {!isLoggedIn ? (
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
        ) : null}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
