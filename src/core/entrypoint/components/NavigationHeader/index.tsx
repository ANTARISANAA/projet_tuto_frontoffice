import { Button, Space } from 'antd';
import {
  BarChartOutlined,
  CreditCardOutlined,
  HomeOutlined,
  LogoutOutlined,
  SafetyOutlined,
  ScheduleOutlined,
  UsergroupDeleteOutlined,
} from '@ant-design/icons';
import { Header } from 'antd/es/layout/layout';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { TENANT_NAME } from '../../../../utils/constants';
import LanguageSwitch from '../../../components/LanguageSwitch';
import { PrivateRoutes } from '../../../components/PrivateRoutes';
import { messages } from '../../messages';
import './styles.scss';

const navigationItems = [
  {
    href: PrivateRoutes.Dashboard.path,
    label: PrivateRoutes.Dashboard.routeName,
    icon: BarChartOutlined,
    color: 'text-blue-600',
  },
  {
    href: PrivateRoutes.Patients.path,
    label: PrivateRoutes.Patients.routeName,
    icon: UsergroupDeleteOutlined,
    color: 'text-teal-600',
  },
  {
    href: PrivateRoutes.Appointments.path,
    label: PrivateRoutes.Appointments.routeName,
    icon: ScheduleOutlined,
    color: 'text-orange-600',
  },
  {
    href: PrivateRoutes.Billing.path,
    label: PrivateRoutes.Billing.routeName,
    icon: CreditCardOutlined,
    color: 'text-purple-600',
  },
  {
    href: PrivateRoutes.Administration.path,
    label: PrivateRoutes.Administration.routeName,
    icon: SafetyOutlined,
    color: 'text-red-600',
  },
];
export default function NavigationHeader() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <Header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-full items-center justify-between">
        <div className="mr-5 flex items-center gap-2">
          <HomeOutlined className="font-bold text-primary" width={30} />
          <div>
            <div className="font-bold">{TENANT_NAME}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link key={item.href} to={item.href}>
                <Button
                  type={isActive ? 'primary' : 'text'}
                  size="small"
                  className={clsx(
                    'gap-2 px-6 py-4 transition-all duration-200',
                    {
                      'shadow-md': isActive,
                      'hover:bg-gray-100 hover:shadow-sm': !isActive,
                    },
                  )}
                >
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-primary-foreground' : item.color}`}
                  />
                  <span className="hidden lg:inline">{t(item.label)}</span>
                </Button>
              </Link>
            );
          })}
        </div>
        <div>
          <Space>
            <LanguageSwitch />
          </Space>
          <Button
            type="text"
            className="ml-4 text-red"
            onClick={() => console.log('Logout')}
          >
            <LogoutOutlined /> {t(messages.logout)}
          </Button>
        </div>
      </div>
    </Header>
  );
}
