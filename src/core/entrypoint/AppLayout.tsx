import { Layout } from 'antd';
import { Content } from 'antd/es/layout/layout';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import NavigationHeader from './components/NavigationHeader';

export default function AppLayout() {
  return (
    <Layout className="min-h-screen">
      <NavigationHeader />
      <Content className="bg-gray-50">
        <div className="mx-auto p-4">
          <Outlet />
        </div>
      </Content>
      <Footer />
    </Layout>
  );
}
