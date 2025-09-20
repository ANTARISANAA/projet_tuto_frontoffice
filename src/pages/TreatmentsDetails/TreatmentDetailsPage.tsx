import React from 'react';
import { Card, Descriptions, Tabs, Tag } from 'antd';
import { useAsync } from 'react-async-states';
import { useParams } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { LOCAL_CURRENCY } from '../../utils/constants';
import { treatmentPlanDetailsProducer } from './data/producers';
import Procedures from './features/procedures';

const { TabPane } = Tabs;

const TreatmentPlanDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    data: treatmentPlan,
    isSuccess,
    isPending,
    isError,
    error,
  } = useAsync.auto(
    {
      producer: treatmentPlanDetailsProducer,
      autoRunArgs: [{ planId: id as string }],
      condition: !!id,
    },
    [id],
  );

  const insuranceAmount = isSuccess
    ? Number(treatmentPlan.estimated_total_cost) *
      (Number(treatmentPlan.insurance_coverage) / 100)
    : null;

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    isSuccess && (
      <div className="space-y-6">
        {/* Header */}
        <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
          {treatmentPlan.title}
        </h1>
        <p className="text-gray-600">{treatmentPlan.description}</p>

        <Card>
          <Descriptions bordered column={2}>
            <Descriptions.Item label="Status">
              <Tag color="blue">{treatmentPlan.status}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Priority">
              <Tag color={treatmentPlan.priority === 'HIGH' ? 'red' : 'green'}>
                {treatmentPlan.priority}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Diagnosis">
              {treatmentPlan.diagnosis}
            </Descriptions.Item>
            <Descriptions.Item label="Notes">
              {treatmentPlan.notes}
            </Descriptions.Item>
            <Descriptions.Item label="Created">
              {new Date(treatmentPlan.created_date).toLocaleDateString('en-US')}
            </Descriptions.Item>
            <Descriptions.Item label="Proposed Start">
              {new Date(treatmentPlan.proposed_start_date).toLocaleDateString(
                'en-US',
              )}
            </Descriptions.Item>
            <Descriptions.Item label="Estimated Completion">
              {new Date(
                treatmentPlan.estimated_completion_date,
              ).toLocaleDateString('en-US')}
            </Descriptions.Item>
            <Descriptions.Item label="Actual Completion">
              {treatmentPlan.actual_completion_date
                ? new Date(
                    treatmentPlan.actual_completion_date,
                  ).toLocaleDateString('en-US')
                : 'Not completed yet'}
            </Descriptions.Item>
            <Descriptions.Item label="Estimated Cost">
              {Number(treatmentPlan.estimated_total_cost).toLocaleString()}{' '}
              {LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Insurance Coverage">
              {treatmentPlan.insurance_coverage}%
            </Descriptions.Item>
            <Descriptions.Item label="Insurance Amount">
              {insuranceAmount?.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}{' '}
              {LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Patient Responsibility">
              {Number(treatmentPlan.patient_responsibility).toLocaleString()}{' '}
              {LOCAL_CURRENCY}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        <Tabs defaultActiveKey="overview">
          <TabPane tab="Procedures" key="procedures">
            <div className="p-4">
              <Procedures treatmentPlanId={treatmentPlan.id} />
            </div>
          </TabPane>
        </Tabs>
      </div>
    )
  );
};

export default TreatmentPlanDetails;
