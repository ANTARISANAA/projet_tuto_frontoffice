import { Button, Card, Col, Empty, Row, Space, Tag, Typography } from 'antd';
import {
  ClockCircleOutlined,
  EditOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useAsync } from 'react-async-states';
import { useTranslation } from 'react-i18next';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { useModal } from '../../core/modals';
import { LOCAL_CURRENCY } from '../../utils/constants';
import { AddAppointmentModal } from './components/AddAppointment';
import DeleteAppointment from './components/DeleteAppointment';
import { EditAppointmentModal } from './components/EditAppointment';
import { ViewAppointmentModal } from './components/ViewAppointment';
import { appointmentsSource } from './data/producers';
import { messages } from './messages';
import type { Appointment } from './types';

const { Text } = Typography;
const getStatusColor = (status: string) => {
  switch (status) {
    case 'CONFIRMED':
      return 'green';
    case 'SCHEDULED':
      return 'orange';
    case 'IN_PROGRESS':
      return 'blue';
    case 'COMPLETED':
      return 'black';
    case 'CANCELLED':
      return 'red';
    case 'NO_SHOW':
      return 'red';
    case 'RESCHEDULED':
      return 'purple';
    default:
      return 'default';
  }
};
const getTypeColor = (type: string) => {
  switch (type) {
    case 'ROUTINE_CHECKUP':
      return 'blue';
    case 'CLEANING':
      return 'green';
    case 'EMERGENCY':
      return 'red';
    case 'IMPLANT':
      return 'purple';
    case 'SURGERY':
      return 'orange';
    case 'CONTROL':
      return 'cyan';
    default:
      return 'default';
  }
};

export default function AppointmentsPage() {
  const { t } = useTranslation();
  const modal = useModal();
  const {
    data: appointments,
    isSuccess,
    isError,
    error,
  } = useAsync.auto({
    source: appointmentsSource,
  });

  if (isError) return <BaseErrorAlert message={error.message} />;
  return (
    isSuccess && (
      <>
        <div className="space-y-6 p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                Appointments
              </h1>
            </div>
            <Space>
              <Button
                type="primary"
                size="large"
                icon={<PlusOutlined />}
                className="border-black bg-black hover:bg-gray-800"
                onClick={() => modal.open(AddAppointmentModal.key)}
              >
                {t(messages.addAppointment)}
              </Button>
            </Space>
          </div>

          {/* Appointments List */}
          <div className="space-y-4">
            {appointments.map((appointment: Appointment) => (
              <Card key={appointment.id} className="border-gray-200 bg-gray-50">
                <Row gutter={16} align="middle">
                  <Col span={4}>
                    <div className="flex items-center">
                      <ClockCircleOutlined className="mr-2 text-gray-600" />
                      <div>
                        <Text className="text-lg font-semibold text-gray-800">
                          {dayjs(appointment.appointment_date).format(
                            'DD-MM-YYYY',
                          )}
                        </Text>
                        <br />
                        <Text className="text-lg font-semibold text-gray-800">
                          {appointment.start_time.substring(0, 5)}
                        </Text>
                        <br />
                        <Text className="text-gray-600">
                          ({appointment.duration_minutes} {t(messages.duration)}
                          )
                        </Text>
                      </div>
                    </div>
                  </Col>
                  <Col span={2}>
                    <Tag
                      color={getStatusColor(appointment.status)}
                      className="text-white"
                    >
                      {appointment.status.replace('_', ' ')}
                    </Tag>
                  </Col>
                  <Col span={2}>
                    <Tag color={getTypeColor(appointment.appointment_type)}>
                      {appointment.appointment_type.replace('_', ' ')}
                    </Tag>
                  </Col>
                  <Col span={6}>
                    <div>
                      <Text className="block font-semibold text-gray-800">
                        Patient: {appointment.patient_details.full_name}
                      </Text>
                      <Text className="block text-gray-800">
                        {appointment.patient_details.phone_number}
                      </Text>
                      <Text className="text-gray-600">
                        Reason: {appointment.reason}
                      </Text>
                    </div>
                  </Col>
                  <Col span={4}>
                    <div>
                      <Text className="block font-medium text-gray-700">
                        {t(messages.practitioner)}:{' '}
                        {appointment.dentist_details.first_name}{' '}
                        {appointment.dentist_details.last_name}
                      </Text>
                    </div>
                  </Col>
                  <Col span={4}>
                    <div>
                      <Text className="block font-medium text-gray-700">
                        Cost
                      </Text>
                      <Text className="text-gray-800">
                        {appointment.estimated_cost
                          ? `${appointment.estimated_cost} ${LOCAL_CURRENCY}`
                          : 'Free'}
                      </Text>
                    </div>
                  </Col>
                  <Col span={2}>
                    <Space direction="vertical" size="small">
                      <Button
                        size="small"
                        icon={<UserOutlined />}
                        className="border-gray-300 text-gray-700"
                        onClick={() =>
                          modal.open(ViewAppointmentModal.key, { appointment })
                        }
                      >
                        {t(messages.file)}
                      </Button>
                      <Button
                        size="small"
                        icon={<EditOutlined />}
                        className="border-gray-300 text-gray-700"
                        onClick={() =>
                          modal.open(EditAppointmentModal.key, { appointment })
                        }
                      >
                        {t(messages.edit)}
                      </Button>
                      <DeleteAppointment appointmentId={appointment.id} />
                    </Space>
                  </Col>
                </Row>
              </Card>
            ))}
          </div>
        </div>
        <>
          {appointments.length === 0 && (
            <Card>
              <Empty description="No appointments." />
            </Card>
          )}
        </>
      </>
    )
  );
}
