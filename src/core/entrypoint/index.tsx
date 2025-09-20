import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { getUserRole } from '../../config/auth/utils';
import Appointments from '../../pages/Appointments';
import Billing from '../../pages/Billing';
import BillingDetails from '../../pages/BillingDetails';
// Import components
import Dashboard from '../../pages/Dashboard';
import Login from '../../pages/Login';
import PatientDetails from '../../pages/PatientDetails';
import Patients from '../../pages/Patients';
import SlotsPage from '../../pages/Slots';
import Treatments from '../../pages/Treatments';
import TreatmentPlanDetails from '../../pages/TreatmentsDetails/TreatmentDetailsPage';
import UsersList from '../../pages/users';
import { userRoles } from '../../utils/constants';
import NotFound from '../components/NotFound';
import { PrivateRoutes } from '../components/PrivateRoutes';
import AppLayout from './AppLayout';
import AppProviders from './AppProviders';

export default function App() {
  const userRole = getUserRole();

  const isAdmin = userRole === userRoles.ADMIN;
  const isAssistant = userRole === userRoles.ASSISTANT;
  const isSecretary = userRole === userRoles.SECRETARY;
  const isDoctor = userRole === userRoles.DENTIST;

  return (
    <AppProviders>
      <Router>
        <Routes>
          <Route path={PrivateRoutes.Login.path} element={<Login />} />
          <Route path="/" element={<AppLayout />}>
            {/* Dashboard route */}
            <Route
              path={PrivateRoutes.Dashboard.path}
              element={<Dashboard />}
            />
            {(isAssistant || isSecretary || isDoctor) && (
              <>
                <Route
                  path={PrivateRoutes.Patients.path}
                  element={<Patients />}
                />
                <Route
                  path={PrivateRoutes.PatientDetails.path}
                  element={<PatientDetails />}
                />
              </>
            )}
            {/* Appointments route */}
            {(isDoctor || isSecretary) && (
              <>
                <Route
                  path={PrivateRoutes.Appointments.path}
                  element={<Appointments />}
                />
                <Route
                  path={PrivateRoutes.Slots.path}
                  element={<SlotsPage />}
                />
              </>
            )}
            {/* Billing route */}
            {isSecretary && (
              <>
                <Route
                  path={PrivateRoutes.Billing.path}
                  element={<Billing />}
                />
                <Route
                  path={PrivateRoutes.BillingDetails.path}
                  element={<BillingDetails />}
                />
              </>
            )}
            {isDoctor && (
              <>
                <Route
                  path={PrivateRoutes.TreatmentsDetails.path}
                  element={<TreatmentPlanDetails />}
                />
                <Route
                  path={PrivateRoutes.Treatments.path}
                  element={<Treatments />}
                />
              </>
            )}
            {isAdmin && (
              <Route path={PrivateRoutes.Users.path} element={<UsersList />} />
            )}
            {/* Default route - redirect to dashboard */}
            <Route index element={<Dashboard />} />
            {/* Catch all route */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </AppProviders>
  );
}
