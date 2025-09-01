import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import DashboardPage from './index';

export const DashboardRouteConfig = {
  path: PrivateRoutes.Dashboard.path,
  element: <DashboardPage />,
};
