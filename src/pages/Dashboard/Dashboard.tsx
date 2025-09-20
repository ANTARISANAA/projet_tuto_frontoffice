import { Card, Tag } from 'antd';
import {
  AlertOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  RiseOutlined,
  UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAsync } from 'react-async-states';
import { useTranslation } from 'react-i18next';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { appointmentsSource } from '../Appointments/data/producers';
import { invoicesSource } from '../Billing/data/producers';
import { patientsSource } from '../Patients/data/producers';
import { messages } from './messages';

export default function DashboardPage() {
  const { t } = useTranslation();
  const {
    data: appointments,
    isPending,
    isSuccess,
    isError,
    error,
  } = useAsync.auto({
    source: appointmentsSource,
  });

  const {
    data: patients,
    isSuccess: isPatientsSuccess,
    isPending: isPatientsPending,
    isError: isPatientsError,
    error: patientsError,
  } = useAsync.auto({
    source: patientsSource,
  });

  const {
    data: invoices,
    isSuccess: isInvoicesSuccess,
    isPending: isInvoicesPending,
    isError: isInvoicesError,
    error: invoicesError,
  } = useAsync.auto({
    source: invoicesSource,
  });

  const today = dayjs().format('YYYY-MM-DD');
  const todaysAppointments = isSuccess
    ? appointments.filter(
        (appt) => dayjs(appt.appointment_date).format('YYYY-MM-DD') === today,
      )
    : [];

  const emergencyCount = todaysAppointments.filter(
    (appt) => appt.appointment_type === 'EMERGENCY',
  ).length;

  if (isError || isPatientsError || isInvoicesError)
    return (
      <BaseErrorAlert
        message={
          error?.message || patientsError?.message || invoicesError?.message
        }
      />
    );

  if (isPending || isPatientsPending || isInvoicesPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  return (
    isSuccess &&
    isPatientsSuccess &&
    isInvoicesSuccess && (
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
            <RiseOutlined className="text-green-700" />{' '}
            {t(messages.systemActive)}
          </Tag>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
            <div className="text-3xl font-bold text-blue-600">
              {patients.length}
            </div>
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
            <div className="text-3xl font-bold text-teal-600">
              {todaysAppointments.length}
            </div>
            <div className="mt-1">
              <Tag color="red" className="text-xs">
                {emergencyCount} {t(messages.emergency)}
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
            <div className="text-3xl font-bold text-orange-600">
              {invoices.length}
            </div>
          </Card>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Upcoming Appointments */}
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
              {todaysAppointments.length > 0
                ? todaysAppointments.map((a, i) => (
                    <div
                      key={a.id || i}
                      className="flex items-center justify-between rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-teal-50 p-4 transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        {a.priority === 'HIGH' && (
                          <AlertOutlined className="text-red-500" />
                        )}
                        <div>
                          {/* Patient full name */}
                          <p className="font-semibold text-gray-900">
                            {a.patient_details.full_name}
                          </p>
                          {/* Appointment type and dentist */}
                          <p className="text-sm text-gray-500">
                            {a.appointment_type.replace(/_/g, ' ')} -{' '}
                            {a.dentist_details.first_name}{' '}
                            {a.dentist_details.last_name}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        {/* Time (HH:mm) */}
                        <div className="text-lg font-bold text-blue-600">
                          {a.start_time.slice(0, 5)}
                        </div>
                        {a.priority === 'HIGH' && (
                          <Tag color="red" className="text-xs">
                            {t(messages.emergency)}
                          </Tag>
                        )}
                      </div>
                    </div>
                  ))
                : 'No appointments for today'}
            </div>
          </Card>

          {/* Recent Activity */}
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
            No recent activities for today
          </Card>
        </div>
      </div>
    )
  );
}
