import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Administration from '../../pages/Administration';
import Appointments from '../../pages/Appointments';
import Billing from '../../pages/Billing';
// Import components
import Dashboard from '../../pages/Dashboard';
import Login from '../../pages/Login';
import Patients from '../../pages/Patients';
import NotFound from '../components/NotFound';
import { PrivateRoutes } from '../components/PrivateRoutes';
import AppLayout from './AppLayout';
import AppProviders from './AppProviders';

export default function App() {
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
            {/* Patients route */}
            <Route path={PrivateRoutes.Patients.path} element={<Patients />} />
            {/* Appointments route */}
            <Route
              path={PrivateRoutes.Appointments.path}
              element={<Appointments />}
            />
            {/* Billing route */}
            <Route path={PrivateRoutes.Billing.path} element={<Billing />} />
            {/* Administration route */}
            <Route
              path={PrivateRoutes.Administration.path}
              element={<Administration />}
            />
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
