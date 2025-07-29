import {lazy} from 'react';
import {BrowserRouter} from 'react-router';
import {Routes, Route} from 'react-router';
import EventService from '../service/EventService';

const MainLayout = lazy(() => import('../layout/MainLayout'));
const Home = lazy(() => import('../components/home/Home'));
const MuiTheme = lazy(() => import('../components/home/MuiTheme'));
const ContactUs = lazy(() => import('../components/home/ContactUs'));
const AboutUs = lazy(() => import('../components/home/AboutUs'));
const Account = lazy(() => import('../components/account/Account'));
const UpdateAccount = lazy(() => import('../components/account/UpdateAccount'));
const DeleteAccount = lazy(() => import('../components/account/DeleteAccount'));
const EventList = lazy(() => import('../components/event/Event'));
const EventDetail = lazy(() => import('../components/event/ViewEvent'));
const EventBooking = lazy(() => import('../components/event/EventBooking'));
const MyEvent = lazy(() => import('../components/myEvent/MyEvent'));
const CreateMyEvent = lazy(() => import('../components/myEvent/CreateMyEvent'));
const ViewMyEvent = lazy(() => import('../components/myEvent/ViewMyEvent'));
const UpdateMyEvent = lazy(() => import('../components/myEvent/UpdateMyEvent'));
const MyBooking = lazy(() => import('../components/myBooking/MyBooking'));
const ViewMyBooking = lazy(() => import('../components/myBooking/ViewMyBooking'));
const CancelMyBooking = lazy(() => import('../components/myBooking/CancelMyBooking'));

// admin components
const AdminLayout = lazy(() => import('../layout/AdminLayout'));
const Dashboard = lazy(() => import('../components/admin/Dashboard'));
const UserList = lazy(() => import('../components/admin/user/UserList'));
const ViewUser = lazy(() => import('../components/admin/user/ViewUser'));
const UpdateUser = lazy(() => import('../components/admin/user/UpdateUser'));
const AdminEventList = lazy(() => import('../components/admin/event/AdminEventList'));
const ViewAdminEventList = lazy(
  () => import('../components/admin/event/ViewAdminEventList')
);
const RefundRequestList = lazy(
  () => import('../components/admin/systemLog/SystemLogList')
);
const ViewRefundRequest = lazy(
  () => import('../components/admin/refund/ViewRefundRequest')
);
const SystemLogList = lazy(() => import('../components/admin/systemLog/SystemLogList'));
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
