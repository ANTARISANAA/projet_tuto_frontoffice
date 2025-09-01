import { messages } from './messages';

export const PrivateRoutes = Object.freeze({
  Login: Object.freeze({
    path: '/login',
    routeName: messages.login,
  }),
  Dashboard: Object.freeze({
    path: '/dashboard',
    routeName: messages.dashboard,
  }),
  Patients: Object.freeze({
    path: '/patients',
    routeName: messages.patients,
  }),
  Appointments: Object.freeze({
    path: '/appointments',
    routeName: messages.appointments,
  }),
  Billing: Object.freeze({
    path: '/billing',
    routeName: messages.billing,
  }),
  Administration: Object.freeze({
    path: '/administration',
    routeName: messages.administration,
  }),
});
