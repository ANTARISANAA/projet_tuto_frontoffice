import React, { useState } from 'react';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Row,
  Select,
  Space,
  Tag,
  Typography,
} from 'antd';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  EditOutlined,
  FilterOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useTranslation } from 'react-i18next';
import { messages } from './messages';

const { Title, Text } = Typography;
const { Option } = Select;

// Mock data for appointments
const mockAppointments = [
  {
    id: 1,
    time: '09:00',
    duration: 30,
    status: 'confirmed',
    type: 'control',
    patientName: 'Marie Dupont',
    phone: '06 12 34 56 78',
    practitioner: 'Dr. Martin Dubois',
    notes: 'Contrôle de routine',
  },
  {
    id: 2,
    time: '09:30',
    duration: 45,
    status: 'confirmed',
    type: 'cleaning',
    patientName: 'Jean Martin',
    phone: '06 98 76 54 32',
    practitioner: 'Dr. Sophie Laurent',
    notes: 'Détartrage complet',
  },
  {
    id: 3,
    time: '10:00',
    duration: 60,
    status: 'pending',
    type: 'consultation',
    patientName: 'Sophie Bernard',
    phone: '06 11 22 33 44',
    practitioner: 'Dr. Martin Dubois',
    notes: 'Consultation pour douleur',
  },
  {
    id: 4,
    time: '10:30',
    duration: 30,
    status: 'confirmed',
    type: 'control',
    patientName: 'Pierre Durand',
    phone: '06 55 66 77 88',
    practitioner: 'Dr. Sophie Laurent',
    notes: 'Contrôle post-traitement',
  },
  {
    id: 5,
    time: '11:00',
    duration: 90,
    status: 'emergency',
    type: 'emergency',
    patientName: 'Alice Moreau',
    phone: '06 99 88 77 66',
    practitioner: 'Dr. Martin Dubois',
    notes: 'Douleur intense - urgence',
  },
];

// Mock statistics
const mockStats = {
  total: 5,
  confirmed: 3,
  pending: 1,
  emergency: 1,
};

export default function AppointmentsPage() {
  const { t } = useTranslation();
  const [selectedDate, setSelectedDate] = useState(dayjs('2024-02-20'));
  const [selectedPractitioner, setSelectedPractitioner] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'black';
      case 'pending':
        return 'orange';
      case 'emergency':
        return 'red';
      case 'cancelled':
        return 'red';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'control':
        return 'blue';
      case 'cleaning':
        return 'green';
      case 'emergency':
        return 'red';
      case 'consultation':
        return 'purple';
      default:
        return 'default';
    }
  };

  const formatDate = (date: dayjs.Dayjs) => {
    const days = [
      'dimanche',
      'lundi',
      'mardi',
      'mercredi',
      'jeudi',
      'vendredi',
      'samedi',
    ];
    const months = [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ];

    const dayName = days[date.day()];
    const day = date.date();
    const month = months[date.month()];
    const year = date.year();

    return `${dayName} ${day} ${month} ${year}`;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div>
          <Title level={1} className="!mb-2 !text-gray-800">
            {t(messages.title)}
          </Title>
          <Text className="text-lg text-gray-600">{t(messages.subtitle)}</Text>
        </div>
        <Space>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            className="border-black bg-black hover:bg-gray-800"
          >
            {t(messages.addAppointment)}
          </Button>
          <Button
            size="large"
            icon={<CalendarOutlined />}
            className="border-gray-300 text-gray-700"
          >
            {t(messages.calendarView)}
          </Button>
        </Space>
      </div>

      {/* Filters and Statistics Row */}
      <Row gutter={16}>
        <Col span={16}>
          <Card className="border-gray-200 bg-gray-50">
            <div className="mb-4 flex items-center">
              <FilterOutlined className="mr-2 text-gray-600" />
              <Title level={4} className="!mb-0 !text-gray-800">
                {t(messages.filters)}
              </Title>
            </div>
            <Row gutter={16}>
              <Col span={6}>
                <div className="mb-2">
                  <Text className="font-medium text-gray-700">
                    {t(messages.date)}
                  </Text>
                </div>
                <DatePicker
                  value={selectedDate}
                  onChange={(date) => setSelectedDate(date || dayjs())}
                  format="DD-MMM-YYYY"
                  className="w-full"
                />
              </Col>
              <Col span={6}>
                <div className="mb-2">
                  <Text className="font-medium text-gray-700">
                    {t(messages.practitioner)}
                  </Text>
                </div>
                <Select
                  value={selectedPractitioner}
                  onChange={setSelectedPractitioner}
                  className="w-full"
                >
                  <Option value="all">{t(messages.allPractitioners)}</Option>
                  <Option value="dr-dubois">Dr. Martin Dubois</Option>
                  <Option value="dr-laurent">Dr. Sophie Laurent</Option>
                </Select>
              </Col>
              <Col span={6}>
                <div className="mb-2">
                  <Text className="font-medium text-gray-700">
                    {t(messages.type)}
                  </Text>
                </div>
                <Select
                  value={selectedType}
                  onChange={setSelectedType}
                  className="w-full"
                >
                  <Option value="all">{t(messages.allTypes)}</Option>
                  <Option value="control">{t(messages.control)}</Option>
                  <Option value="cleaning">{t(messages.cleaning)}</Option>
                  <Option value="consultation">
                    {t(messages.consultation)}
                  </Option>
                  <Option value="emergency">{t(messages.emergency)}</Option>
                </Select>
              </Col>
              <Col span={6}>
                <div className="mb-2">
                  <Text className="font-medium text-gray-700">
                    {t(messages.status)}
                  </Text>
                </div>
                <Select
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                  className="w-full"
                >
                  <Option value="all">{t(messages.allStatuses)}</Option>
                  <Option value="confirmed">{t(messages.confirmed)}</Option>
                  <Option value="pending">{t(messages.pending)}</Option>
                  <Option value="emergency">{t(messages.emergency)}</Option>
                </Select>
              </Col>
            </Row>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="h-full border-gray-200 bg-gray-50">
            <Title level={4} className="!mb-4 !text-gray-800">
              {t(messages.dailyStatistics)}
            </Title>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Text className="text-gray-700">
                  {t(messages.totalAppointments)}
                </Text>
                <Text className="text-lg font-semibold text-black">
                  {mockStats.total}
                </Text>
              </div>
              <div className="flex items-center justify-between">
                <Text className="text-gray-700">
                  {t(messages.confirmedCount)}
                </Text>
                <Text className="font-semibold text-green-600">
                  {mockStats.confirmed}
                </Text>
              </div>
              <div className="flex items-center justify-between">
                <Text className="text-gray-700">
                  {t(messages.pendingCount)}
                </Text>
                <Text className="font-semibold text-orange-600">
                  {mockStats.pending}
                </Text>
              </div>
              <div className="flex items-center justify-between">
                <Text className="text-gray-700">
                  {t(messages.emergenciesCount)}
                </Text>
                <Text className="font-semibold text-red-600">
                  {mockStats.emergency}
                </Text>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Appointments List Header */}
      <div className="flex items-center justify-between">
        <Title level={3} className="!mb-0 !text-gray-800">
          {t(messages.appointmentsFor)} {formatDate(selectedDate)}
        </Title>
        <Text className="text-gray-600">
          {mockAppointments.length} {t(messages.appointmentsFound)}
        </Text>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {mockAppointments.map((appointment) => (
          <Card key={appointment.id} className="border-gray-200 bg-gray-50">
            <Row gutter={16} align="middle">
              <Col span={4}>
                <div className="flex items-center">
                  <ClockCircleOutlined className="mr-2 text-gray-600" />
                  <div>
                    <Text className="text-lg font-semibold text-gray-800">
                      {appointment.time}
                    </Text>
                    <br />
                    <Text className="text-gray-600">
                      ({appointment.duration} {t(messages.duration)})
                    </Text>
                  </div>
                </div>
              </Col>
              <Col span={2}>
                <Tag
                  color={getStatusColor(appointment.status)}
                  className="text-white"
                >
                  {t(
                    messages[appointment.status as keyof typeof messages] ||
                      appointment.status,
                  )}
                </Tag>
              </Col>
              <Col span={2}>
                <Tag color={getTypeColor(appointment.type)}>
                  {t(
                    messages[appointment.type as keyof typeof messages] ||
                      appointment.type,
                  )}
                </Tag>
              </Col>
              <Col span={6}>
                <div>
                  <Text className="block font-semibold text-gray-800">
                    {appointment.patientName}
                  </Text>
                  <Text className="text-gray-600">{appointment.phone}</Text>
                </div>
              </Col>
              <Col span={4}>
                <div>
                  <Text className="block font-medium text-gray-700">
                    {t(messages.practitioner)}
                  </Text>
                  <Text className="text-gray-800">
                    {appointment.practitioner}
                  </Text>
                </div>
              </Col>
              <Col span={4}>
                <div>
                  <Text className="block font-medium text-gray-700">
                    {t(messages.notes)}
                  </Text>
                  <Text className="text-gray-800">{appointment.notes}</Text>
                </div>
              </Col>
              <Col span={2}>
                <Space direction="vertical" size="small">
                  <Button
                    size="small"
                    icon={<UserOutlined />}
                    className="border-gray-300 text-gray-700"
                  >
                    {t(messages.file)}
                  </Button>
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    className="border-gray-300 text-gray-700"
                  >
                    {t(messages.edit)}
                  </Button>
                </Space>
              </Col>
            </Row>
          </Card>
        ))}
      </div>
    </div>
  );
}
