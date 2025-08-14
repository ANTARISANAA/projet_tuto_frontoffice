import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Link,
} from 'react-router-dom';
import { Layout, Menu, Select, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import HomePage from '../../pages/Home';
import AboutPage from '../../pages/About';
import ContactPage from '../../pages/Contact';
import Login from '../../pages/Login';

const { Header, Content } = Layout;

// Navigation Header Component
function NavigationHeader() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState('en');

  const changeLanguage = (lng: string) => {
    setLanguage(lng);
    i18n.changeLanguage(lng);
  };

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">{t('home', 'Home')}</Link>,
    },
    {
      key: '/login',
      label: <Link to="/login">{t('login', 'Login')}</Link>,
    },
    {
      key: '/about',
      label: <Link to="/about">{t('about', 'About')}</Link>,
    },
    {
      key: '/contact',
      label: <Link to="/contact">{t('contact', 'Contact')}</Link>,
    },
  ];

  return (
    <Header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-blue-600 mr-8">
            {t('appName', 'My App')}
          </h1>
          <Menu
            mode="horizontal"
            items={menuItems}
            className="border-0 bg-transparent"
          />
        </div>
        <Space>
          <Select
            value={language}
            onChange={changeLanguage}
            options={[
              { value: 'en', label: 'English' },
              { value: 'fr', label: 'Français' },
            ]}
            className="w-32"
          />
        </Space>
      </div>
    </Header>
  );
}

// Main Layout Component
function MainLayout() {
  return (
    <Layout className="min-h-screen">
      <NavigationHeader />
      <Content className="p-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </Content>
    </Layout>
  );
}

// Main App Component with Routes
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </Router>
  );
}
