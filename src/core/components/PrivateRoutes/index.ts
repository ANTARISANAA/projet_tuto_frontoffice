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
  PatientDetails: Object.freeze({
    path: '/patients/:id',
    make: (id: string) => `/patients/${id}`,
  }),
  Appointments: Object.freeze({
    path: '/appointments',
    routeName: messages.appointments,
  }),
  Billing: Object.freeze({
    path: '/billing/invoices',
    routeName: messages.billing,
  }),
  BillingDetails: Object.freeze({
    path: '/billing/invoices/:id',
    make: (id: string) => `/billing/invoices/${id}`,
    routeName: messages.billing,
  }),
  Treatments: Object.freeze({
    path: '/treatments',
    routeName: 'Treatment',
  }),
  TreatmentsDetails: Object.freeze({
    path: '/treatments/:id',
    make: (id: string) => `/treatments/${id}`,
    routeName: messages.billing,
  }),
  Administration: Object.freeze({
    path: '/administration',
    routeName: messages.administration,
  }),
  Slots: Object.freeze({
    path: '/time-slots',
    routeName: messages.slots,
  }),
  Users: Object.freeze({
    path: '/users',
    routeName: messages.users,
  }),
});
