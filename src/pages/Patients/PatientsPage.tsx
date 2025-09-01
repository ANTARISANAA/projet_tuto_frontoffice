'use client';

import { useState } from 'react';
import { Button, Card, Input, Space, Tag } from 'antd';
import {
  CalendarOutlined,
  FileTextOutlined,
  MailOutlined,
  PhoneOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { messages } from './messages';

// Mock patient data
const mockPatients = [
  {
    id: 'patient-1',
    firstName: 'Marie',
    lastName: 'Dupont',
    dateOfBirth: '1985-03-15',
    phone: '06 12 34 56 78',
    email: 'marie.dupont@email.com',
    address: '12 Rue de la République, 75001 Paris',
    insurance: 'CPAM Paris',
    lastVisit: '2024-01-15',
    nextAppointment: '2024-02-20',
    status: 'active',
    allergies: ['Pénicilline'],
    emergencyContact: 'Jean Dupont - 06 87 65 43 21',
  },
  {
    id: 'patient-2',
    firstName: 'Jean',
    lastName: 'Martin',
    dateOfBirth: '1978-07-22',
    phone: '06 98 76 54 32',
    email: 'jean.martin@email.com',
    address: '45 Avenue des Champs, 75008 Paris',
    insurance: 'Mutuelle Générale',
    lastVisit: '2024-01-10',
    nextAppointment: null,
    status: 'active',
    allergies: [],
    emergencyContact: 'Sophie Martin - 06 11 22 33 44',
  },
  {
    id: 'patient-3',
    firstName: 'Sophie',
    lastName: 'Bernard',
    dateOfBirth: '1992-11-08',
    phone: '06 55 44 33 22',
    email: 'sophie.bernard@email.com',
    address: '78 Rue du Commerce, 75015 Paris',
    insurance: 'MGEN',
    lastVisit: '2023-12-20',
    nextAppointment: '2024-02-25',
    status: 'inactive',
    allergies: ['Latex', 'Iode'],
    emergencyContact: 'Pierre Bernard - 06 77 88 99 00',
  },
];

export default function PatientsPage() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'active' | 'inactive'
  >('all');

  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch =
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' || patient.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {t(messages.title)}
          </h1>
          <p className="text-gray-600">{t(messages.subtitle)}</p>
        </div>
        <Link to="/">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="flex items-center gap-2"
          >
            {t(messages.addPatient)}
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <Input
            prefix={<SearchOutlined className="text-gray-400" />}
            placeholder={t(messages.searchPatients)}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="min-w-[250px] flex-1"
          />
          <Space>
            <Button
              type={statusFilter === 'all' ? 'primary' : 'default'}
              onClick={() => setStatusFilter('all')}
            >
              {t(messages.all)} ({mockPatients.length})
            </Button>
            <Button
              type={statusFilter === 'active' ? 'primary' : 'default'}
              onClick={() => setStatusFilter('active')}
            >
              {t(messages.active)} (
              {mockPatients.filter((p) => p.status === 'active').length})
            </Button>
            <Button
              type={statusFilter === 'inactive' ? 'primary' : 'default'}
              onClick={() => setStatusFilter('inactive')}
            >
              {t(messages.inactive)} (
              {mockPatients.filter((p) => p.status === 'inactive').length})
            </Button>
          </Space>
        </div>
      </Card>

      {/* Patients List */}
      <div className="grid gap-4">
        {filteredPatients.map((patient) => (
          <Card
            key={patient.id}
            className="pt-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="text-lg font-semibold">
                    {patient.firstName} {patient.lastName}
                  </h3>
                  <Tag color={patient.status === 'active' ? 'blue' : 'default'}>
                    {patient.status === 'active'
                      ? t(messages.active)
                      : t(messages.inactive)}
                  </Tag>
                  {patient.allergies.length > 0 && (
                    <Tag color="red">
                      {t(messages.allergies)} ({patient.allergies.length})
                    </Tag>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                  <div className="space-y-1">
                    <p className="flex items-center gap-2">
                      <CalendarOutlined />
                      {calculateAge(patient.dateOfBirth)} {t(messages.years)}{' '}
                      (né le{' '}
                      {new Date(patient.dateOfBirth).toLocaleDateString(
                        'fr-FR',
                      )}
                      )
                    </p>
                    <p className="flex items-center gap-2">
                      <PhoneOutlined /> {patient.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <MailOutlined /> {patient.email}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p>
                      <strong>{t(messages.insurance)}:</strong>{' '}
                      {patient.insurance}
                    </p>
                    <p>
                      <strong>{t(messages.lastVisit)}:</strong>{' '}
                      {new Date(patient.lastVisit).toLocaleDateString('fr-FR')}
                    </p>
                    {patient.nextAppointment && (
                      <p>
                        <strong>{t(messages.nextAppointment)}:</strong>{' '}
                        {new Date(patient.nextAppointment).toLocaleDateString(
                          'fr-FR',
                        )}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p>
                      <strong>{t(messages.address)}:</strong> {patient.address}
                    </p>
                    <p>
                      <strong>{t(messages.emergencyContact)}:</strong>{' '}
                      {patient.emergencyContact}
                    </p>
                    {patient.allergies.length > 0 && (
                      <p>
                        <strong>{t(messages.allergies)}:</strong>{' '}
                        {patient.allergies.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="ml-4 flex gap-2">
                <Link to={`/clinic/patients/${patient.id}`}>
                  <Button
                    icon={<FileTextOutlined />}
                    className="flex items-center gap-2"
                  >
                    {t(messages.viewDetails)}
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* No results */}
      {filteredPatients.length === 0 && (
        <Card>
          <p className="py-6 text-center text-gray-500">
            Aucun patient trouvé avec ces critères de recherche.
          </p>
        </Card>
      )}
    </div>
  );
}
