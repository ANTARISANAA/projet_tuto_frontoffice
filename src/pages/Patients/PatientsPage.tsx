import { useState } from 'react';
import { Button, Card, Empty, Input, Space, Tag } from 'antd';
import {
  CalendarOutlined,
  EditOutlined,
  FileTextOutlined,
  MailOutlined,
  PhoneOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { Link } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import { useModal } from '../../core/modals';
import { AddPatientModal } from './components/AddPatient';
import { EditPatientModal } from './components/EditPatient';
import { patientsSource } from './data/producers';

export default function PatientsPage() {
  const modal = useModal();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'active' | 'inactive'
  >('all');

  const {
    data: patients,
    isSuccess,
    isPending,
    isError,
    error,
  } = useAsync.auto({
    source: patientsSource,
  });

  const filteredPatients = isSuccess
    ? patients.filter((patient) => {
        const matchesSearch =
          patient.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          patient.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          patient.phone_number.includes(searchTerm) ||
          patient.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'active' && patient.is_active) ||
          (statusFilter === 'inactive' && !patient.is_active);

        return matchesSearch && matchesStatus;
      })
    : [];

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    <div className="space-y-6">
      {isSuccess && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                Patients
              </h1>
            </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className="flex items-center gap-2"
              onClick={() => modal.open(AddPatientModal.key)}
            >
              Add Patient
            </Button>
          </div>

          {/* Search and Filters */}
          <Card>
            <div className="flex flex-wrap items-center gap-4">
              <Input
                prefix={<SearchOutlined className="text-gray-400" />}
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="min-w-[250px] flex-1"
              />
              <Space>
                <Button
                  type={statusFilter === 'all' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('all')}
                >
                  All ({patients.length})
                </Button>
                <Button
                  type={statusFilter === 'active' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('active')}
                >
                  Active ({patients.filter((p) => p.is_active).length})
                </Button>
                <Button
                  type={statusFilter === 'inactive' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('inactive')}
                >
                  Inactive ({patients.filter((p) => !p.is_active).length})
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
                        {patient.first_name} {patient.last_name}
                      </h3>
                      <Tag color={patient.is_active ? 'blue' : 'default'}>
                        {patient.is_active ? 'Active' : 'Inactive'}
                      </Tag>
                      {patient.is_verified && <Tag color="green">Verified</Tag>}
                      {patient.allergies.length > 0 && (
                        <Tag color="red">
                          Allergies ({patient.allergies.length})
                        </Tag>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                      <div className="space-y-1">
                        <p className="flex items-center gap-2">
                          <CalendarOutlined />
                          {patient.age} years old (born on{' '}
                          {new Date(patient.date_of_birth).toLocaleDateString(
                            'en-US',
                          )}
                          )
                        </p>
                        <p className="flex items-center gap-2">
                          <PhoneOutlined /> {patient.phone_number}
                        </p>
                        <p className="flex items-center gap-2">
                          <MailOutlined /> {patient.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p>
                          <strong>Patient Number:</strong>{' '}
                          {patient.patient_number}
                        </p>
                        <p>
                          <strong>Dental Insurance:</strong>{' '}
                          {patient.dental_insurance_provider || 'None'}
                        </p>
                        <p>
                          <strong>Preferred Language:</strong>{' '}
                          {patient.preferred_language}
                        </p>
                        {patient.blood_type && (
                          <p>
                            <strong>Blood Type:</strong> {patient.blood_type}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p>
                          <strong>Address:</strong> {patient.address}
                        </p>
                        <p>
                          <strong>Emergency Contact:</strong>{' '}
                          {patient.emergency_contact_name} -{' '}
                          {patient.emergency_contact_phone}
                        </p>
                        {patient.allergies.length > 0 && (
                          <p>
                            <strong>Allergies:</strong>{' '}
                            {patient.allergies.join(', ')}
                          </p>
                        )}
                        {patient.notes && (
                          <p>
                            <strong>Notes:</strong> {patient.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="ml-4 flex gap-2">
                    <Link to={PrivateRoutes.PatientDetails.make(patient.id)}>
                      <Button
                        icon={<FileTextOutlined />}
                        className="flex items-center gap-2"
                      >
                        View Details
                      </Button>
                    </Link>
                    <Button
                      icon={<EditOutlined />}
                      className="flex items-center gap-2"
                      onClick={() =>
                        modal.open(EditPatientModal.key, { patient: patient })
                      }
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredPatients.length === 0 && (
            <Card>
              <Empty description="No patients found with these search criteria." />
            </Card>
          )}
        </>
      )}
    </div>
  );
}
