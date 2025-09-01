import { Card, Tag } from 'antd';
import {
  AlertOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CreditCardOutlined,
  FileTextOutlined,
  RiseOutlined,
  UserOutlined,
} from '@ant-design/icons';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { messages } from './messages';

export default function DashboardPage() {
  const { t } = useTranslation();
  const appointments = [
    {
      time: '09:00',
      patient: t(messages.marieDupont),
      type: t(messages.control),
      practitioner: t(messages.drDubois),
      urgent: false,
    },
    {
      time: '09:30',
      patient: t(messages.jeanMartin),
      type: t(messages.cleaning),
      practitioner: t(messages.drLaurent),
      urgent: false,
    },
    {
      time: '10:15',
      patient: t(messages.sophieBernard),
      type: t(messages.emergency),
      practitioner: t(messages.drDubois),
      urgent: true,
    },
    {
      time: '11:00',
      patient: t(messages.pierreDurand),
      type: t(messages.implant),
      practitioner: t(messages.drLaurent),
      urgent: false,
    },
  ];

  const activities = [
    {
      action: t(messages.newPatientRegistered),
      details: t(messages.aliceMoreau),
      time: t(messages.timeAgo15min),
      type: 'success',
    },
    {
      action: t(messages.billGenerated),
      details: `${t(messages.bill)} #2024-0156`,
      time: t(messages.timeAgo32min),
      type: 'info',
    },
    {
      action: t(messages.treatmentPlanValidated),
      details: `${t(messages.patient)}: ${t(messages.marcPetit)}`,
      time: t(messages.timeAgo1h),
      type: 'success',
    },
    {
      action: t(messages.appointmentRescheduled),
      details: `${t(messages.claireDubois)} - 14h30`,
      time: t(messages.timeAgo2h),
      type: 'warning',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            {t(messages.title)}
          </h1>
          <p className="text-lg text-gray-500">{t(messages.subtitle)}</p>
        </div>
        <Tag color="green" className="flex items-center gap-2 px-4 py-2">
          <RiseOutlined className="text-green-700" /> {t(messages.systemActive)}
        </Tag>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card
          className="glass-effect border-l-4 border-l-blue-500 transition-all duration-200 hover:shadow-lg"
          variant="outlined"
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-sm font-medium text-gray-500">
              {t(messages.activePatients)}
            </span>
            <div className="rounded-lg bg-blue-100 p-2">
              <UserOutlined className="text-blue-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-600">1,247</div>
          <p className="text-xs font-medium text-green-600">
            +12% par rapport au mois dernier
          </p>
        </Card>

        <Card
          className="glass-effect border-l-4 border-l-teal-500 transition-all duration-200 hover:shadow-lg"
          variant="outlined"
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-sm font-medium text-gray-500">
              {t(messages.todayAppointments)}
            </span>
            <div className="rounded-lg bg-teal-100 p-2">
              <CalendarOutlined className="text-teal-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-teal-600">23</div>
          <div className="mt-1">
            <Tag color="red" className="text-xs">
              3 {t(messages.emergency)}
            </Tag>
          </div>
        </Card>

        <Card
          className="glass-effect border-l-4 border-l-orange-500 transition-all duration-200 hover:shadow-lg"
          variant="outlined"
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-sm font-medium text-gray-500">
              {t(messages.pendingBills)}
            </span>
            <div className="rounded-lg bg-orange-100 p-2">
              <FileTextOutlined className="text-orange-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-600">89</div>
          <p className="text-xs font-medium text-green-600">
            15 plans validés cette semaine
          </p>
        </Card>

        <Card
          className="glass-effect border-l-4 border-l-green-500 transition-all duration-200 hover:shadow-lg"
          variant="outlined"
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-sm font-medium text-gray-500">
              {t(messages.monthlyRevenue)}
            </span>
            <div className="rounded-lg bg-green-100 p-2">
              <CreditCardOutlined className="text-green-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-green-600">€45,231</div>
          <p className="text-xs font-medium text-green-600">
            +8% par rapport au mois dernier
          </p>
        </Card>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Prochains Rendez-vous */}
        <Card
          className="glass-effect medical-shadow"
          title={
            <div className="flex items-center gap-3 text-xl">
              <div className="rounded-lg bg-blue-100 p-2">
                <ClockCircleOutlined className="text-blue-600" />
              </div>
              {t(messages.upcomingAppointments)}
            </div>
          }
        >
          <p className="mb-4 text-base text-gray-500">
            {t(messages.todayAppointments)}
          </p>
          <div className="space-y-4">
            {appointments.map((a, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-teal-50 p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  {a.urgent && <AlertOutlined className="text-red-500" />}
                  <div>
                    <p className="font-semibold text-gray-900">{a.patient}</p>
                    <p className="text-sm text-gray-500">
                      {a.type} - {a.practitioner}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">
                    {a.time}
                  </div>
                  {a.urgent && (
                    <Tag color="red" className="text-xs">
                      {t(messages.emergency)}
                    </Tag>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Activité Récente */}
        <Card
          className="glass-effect medical-shadow"
          title={
            <div className="flex items-center gap-3 text-xl">
              <div className="rounded-lg bg-teal-100 p-2">
                <RiseOutlined className="text-teal-600" />
              </div>
              {t(messages.recentActivities)}
            </div>
          }
        >
          <p className="mb-4 text-base text-gray-500">
            {t(messages.recentActivities)}
          </p>
          <div className="space-y-4">
            {activities.map((act, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50"
              >
                <div
                  className={clsx('mt-2 h-3 w-3 rounded-full', {
                    'bg-green-500': act.type === 'success',
                    'bg-orange-500': act.type === 'warning',
                    'bg-blue-500': act.type === 'info',
                  })}
                ></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{act.action}</p>
                  <p className="text-sm text-gray-500">{act.details}</p>
                  <p className="mt-1 text-xs text-gray-400">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
