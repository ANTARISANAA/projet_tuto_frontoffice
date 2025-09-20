import { useEffect, useMemo } from 'react';
import { Layout } from 'antd';
import { Content } from 'antd/es/layout/layout';
import { Navigate, Outlet } from 'react-router-dom';
import { useIsAuthenticated } from '../../config/auth';
import { getUserData, getUserRole } from '../../config/auth/utils';
import { clearLocalStorage } from '../../utils';
import { userRoles } from '../../utils/constants';
import { PrivateRoutes } from '../components/PrivateRoutes';
import Footer from './components/Footer';
import NavigationHeader from './components/NavigationHeader';

export default function AppLayout() {
  const authenticated = useIsAuthenticated();
  const userData = getUserData();
  const userRole = getUserRole();
  const isAdmin = userRole === userRoles.ADMIN;
  const isUserAuthorized =
    userData &&
    (userData.role !== userRoles.ADMIN ||
      (userData.role === userRoles.ADMIN && !!userData.cabinet));

  useEffect(() => {
    if (!authenticated || !isUserAuthorized) {
      clearLocalStorage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, isAdmin]);

  const routeElement = useMemo(
    () =>
      authenticated && isUserAuthorized ? (
        <>
          <Layout className="min-h-screen">
            <NavigationHeader />
            <Content className="bg-gray-50">
              <div className="mx-auto p-4">
                <Outlet />
              </div>
            </Content>
            <Footer />
          </Layout>
        </>
      ) : (
        <Navigate to={PrivateRoutes.Login.path} replace />
      ),
    [authenticated, isUserAuthorized],
  );
  return routeElement;
}
