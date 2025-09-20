import { useMemo } from 'react';
import { Button, Tag } from 'antd';
import {
  BarChartOutlined,
  CreditCardOutlined,
  FileTextOutlined,
  HomeOutlined,
  LogoutOutlined,
  ScheduleOutlined,
  UsergroupDeleteOutlined,
} from '@ant-design/icons';
import { Header } from 'antd/es/layout/layout';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { logoutSource } from '../../../../config/auth/source';
import { getUserData, getUserRole } from '../../../../config/auth/utils';
import { userRoles } from '../../../../utils/constants';
import { PrivateRoutes } from '../../../components/PrivateRoutes';
import { messages } from '../../messages';
import { getTenantData } from '../../utils';
import './styles.scss';

const navigationItems = [
  {
    href: PrivateRoutes.Dashboard.path,
    label: PrivateRoutes.Dashboard.routeName,
    icon: BarChartOutlined,
    color: 'text-blue-600',
    role: 'all',
  },
  {
    href: PrivateRoutes.Users.path,
    label: PrivateRoutes.Users.routeName,
    icon: UsergroupDeleteOutlined,
    color: 'text-blue-600',
    role: [userRoles.ADMIN],
  },
  {
    href: PrivateRoutes.Patients.path,
    label: PrivateRoutes.Patients.routeName,
    icon: UsergroupDeleteOutlined,
    color: 'text-teal-600',
    role: [userRoles.DENTIST, userRoles.ASSISTANT, userRoles.SECRETARY],
  },
  {
    href: PrivateRoutes.Slots.path,
    label: PrivateRoutes.Slots.routeName,
    icon: ScheduleOutlined,
    color: 'text-orange-600',
    role: [userRoles.DENTIST, userRoles.SECRETARY],
  },
  {
    href: PrivateRoutes.Appointments.path,
    label: PrivateRoutes.Appointments.routeName,
    icon: ScheduleOutlined,
    color: 'text-orange-600',
    role: [userRoles.DENTIST, userRoles.SECRETARY],
  },
  {
    href: PrivateRoutes.Treatments.path,
    label: PrivateRoutes.Treatments.routeName,
    icon: FileTextOutlined,
    color: 'text-orange-600',
    role: [userRoles.DENTIST],
  },
  {
    href: PrivateRoutes.Billing.path,
    label: PrivateRoutes.Billing.routeName,
    icon: CreditCardOutlined,
    color: 'text-purple-600',
    role: [userRoles.SECRETARY],
  },
];
export default function NavigationHeader() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const userRole = getUserRole();
  const tenantData = getTenantData();
  const userData = getUserData();

  const filtredNavigationItems = useMemo(() => {
    return navigationItems.filter((item) => {
      if (item.role === 'all') return item;
      else {
        return Array.isArray(item.role) && item.role.includes(userRole);
      }
    });
  }, [userRole]);

  return (
    <Header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-full items-center justify-between">
        <div className="mr-5 flex items-center gap-2">
          <HomeOutlined className="font-bold text-primary" width={30} />
          <div>
            <div className="font-bold">
              {tenantData?.name} | {userData?.username}
            </div>
          </div>
          {userData && (
            <Tag
              color={userData.role === 'DENTIST' ? 'blue' : 'green'}
              className="rounded-md px-1 py-[2px] text-xs"
            >
              {userData.role}
            </Tag>
          )}
        </div>
        <div className="flex items-center gap-1">
          {filtredNavigationItems.map((item) => {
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
          <Button
            type="text"
            className="ml-4 text-red"
            onClick={() => logoutSource.runc({})}
          >
            <LogoutOutlined /> {t(messages.logout)}
          </Button>
        </div>
      </div>
    </Header>
  );
}
