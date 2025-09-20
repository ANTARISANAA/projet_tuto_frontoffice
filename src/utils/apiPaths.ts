export const ADMIN_API_PATHS = {
  auth: '/auth/login/',
  logout: '/auth/logout/',
  patients: {
    base: '/patients/',
    getById: (id?: string) => `/patients/${id}/`,
    update: (id?: string) => `/patients/${id}/`,
    delete: (id?: string) => `/patients/${id}/`,
    add: '/auth/signup/',
  },
  appointments: {
    base: '/appointments/',
    update: (id?: string) => `/appointments/${id}`,
    time_slots: '/appointments/time-slots/',
  },
  cabinets: {
    getById: (id?: string) => `/cabinets/${id}/`,
  },
  users: {
    base: '/auth/users/',
    update: (id?: string) => `/auth/users/${id}/`,
    delete: (id?: string) => `/auth/users/${id}/`,
    add: '/auth/signup/',
  },
  billing: {
    invoices: {
      base: '/billing/invoices/',
      getById: (id?: string) => `/billing/invoices/${id}/`,
      update: (id?: string) => `/billing/invoices/${id}/`,
      delete: (id?: string) => `/billing/invoices/${id}/`,
      csv: (id?: string) => `/billing/invoices/${id}/export/csv/`,
    },
    payment: {
      base: '/billing/payments/',
      getById: (id?: string) => `/billing/payments/${id}/`,
      update: (id?: string) => `/billing/payments/${id}/`,
      delete: (id?: string) => `/billing/payments/${id}/`,
    },
  },
  treatment: {
    procedures: {
      base: '/treatments/procedures/',
      getById: (id?: string) => `/treatments/procedures/${id}/`,
      update: (id?: string) => `/treatments/procedures/${id}/`,
      delete: (id?: string) => `/treatments/procedures/${id}/`,
    },
    plans: {
      base: '/treatments/treatment-plans/',
      getById: (id?: string) => `/treatments/treatment-plans/${id}/`,
      update: (id?: string) => `/treatments/treatment-plans/${id}/`,
      delete: (id?: string) => `/treatments/treatment-plans/${id}/`,
    },
    ccamCode: '/treatments/ccam-codes/',
  },
} as const;
