import React, { useState } from 'react';
import { Button, Card, Empty, Input, Select, Tag } from 'antd';
import {
  EditOutlined,
  FileTextOutlined,
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { Link } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import { useModal } from '../../core/modals';
import { LOCAL_CURRENCY } from '../../utils/constants';
import { AddPlanModal } from './components/AddPlan';
import DeletePlan from './components/DeletePlan';
import { EditPlanModal } from './components/EditPlan';
import { treatmentPlansSource } from './data/producers';

const { Option } = Select;

// Mock treatment plans (adapted to your new schema)
// const data = [
//   {
//     id: 'plan-uuid',
//     patient: 'patient-uuid',
//     dentist: 'dentist-uuid',
//     title: 'Comprehensive Dental Treatment',
//     description: 'Restorations, crowns and fillings',
//     diagnosis: 'Multiple cavities',
//     status: 'PROPOSED',
//     priority: 'HIGH',
//     created_date: '2025-09-01',
//     proposed_start_date: '2025-10-01',
//     estimated_completion_date: '2025-12-01',
//     actual_completion_date: null,
//     estimated_total_cost: '2500.00',
//     insurance_coverage: '80.00',
//     patient_responsibility: '500.00',
//     notes: 'Phase-based',
//     is_approved_by_patient: false,
//     approval_date: null,
//     cabinet: 'cabinet-uuid',
//   },
// ];

// Options
const categories = [
  'All',
  'Restorative',
  'Orthodontics',
  'Implants',
  'Periodontics',
  'Surgery',
];
const statusOptions = [
  'All',
  'PROPOSED',
  'APPROVED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
];

const TreatmentsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const modal = useModal();
  const { data, isSuccess, isPending, isError, error } = useAsync.auto({
    source: treatmentPlansSource,
  });

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  const filteredPlans = isSuccess
    ? data.filter((plan) => {
        const matchesSearch =
          plan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          plan.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          plan.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
          selectedCategory === 'All' ||
          plan.description.includes(selectedCategory);
        const matchesStatus =
          selectedStatus === 'All' || plan.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
      })
    : [];

  return (
    isSuccess && (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Treatment Plans
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => modal.open(AddPlanModal.key)}
            >
              New Plan
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-4">
            <Input
              prefix={<SearchOutlined />}
              placeholder="Search by patient, title or diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select value={selectedCategory} onChange={setSelectedCategory}>
              {categories.map((c) => (
                <Option key={c} value={c}>
                  {c}
                </Option>
              ))}
            </Select>
            <Select value={selectedStatus} onChange={setSelectedStatus}>
              {statusOptions.map((s) => (
                <Option key={s} value={s}>
                  {s}
                </Option>
              ))}
            </Select>
          </div>
        </Card>

        {/* Plans List */}
        <div className="space-y-4">
          {filteredPlans.length === 0 ? (
            <Card>
              <Empty description="No treatment plans found with these filters." />
            </Card>
          ) : (
            filteredPlans.map((plan) => (
              <Card key={plan.id} className="transition-shadow hover:shadow-md">
                <div className="p-4">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-lg font-semibold">{plan.title}</h3>
                        <Tag color="blue">{plan.status}</Tag>
                        <Tag color={plan.priority === 'HIGH' ? 'red' : 'green'}>
                          {plan.priority}
                        </Tag>
                      </div>
                      <div className="mb-3 flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <UserOutlined />
                          {plan.patient_details.full_name}
                        </span>
                        <span>
                          {plan.dentist_details.first_name}{' '}
                          {plan.dentist_details.last_name}
                        </span>
                        <span>
                          Start date:{' '}
                          {new Date(
                            plan.proposed_start_date,
                          ).toLocaleDateString('en-US')}{' '}
                          - Estimated end date:{' '}
                          {new Date(
                            plan.estimated_completion_date,
                          ).toLocaleDateString('en-US')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold">
                        {Number(plan.estimated_total_cost).toLocaleString()}{' '}
                        {LOCAL_CURRENCY}
                      </p>
                      <p className="text-sm text-gray-600">
                        Patient pays:{' '}
                        {Number(plan.patient_responsibility).toLocaleString()}{' '}
                        {LOCAL_CURRENCY}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link to={PrivateRoutes.TreatmentsDetails.make(plan.id)}>
                      <Button icon={<FileTextOutlined />}>Details</Button>
                    </Link>
                    <Button
                      icon={<EditOutlined />}
                      onClick={() => modal.open(EditPlanModal.key, { plan })}
                    >
                      Modifier
                    </Button>
                    <DeletePlan planId={plan.id} />
                    <Link to={PrivateRoutes.PatientDetails.make(plan.patient)}>
                      <Button icon={<UserOutlined />}>Patient</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    )
  );
};

export default TreatmentsPage;
