import { Card, Descriptions, Tag } from 'antd';
import { useAsync } from 'react-async-states';
import { useParams } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { patientDetailsProducer } from './data/producers';

export default function PatientDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const {
    data: patient,
    isSuccess,
    isPending,
    isError,
    error,
  } = useAsync.auto(
    {
      producer: patientDetailsProducer,
      autoRunArgs: [{ patientId: id as string }],
      condition: !!id,
    },
    [id],
  );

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
      <div className="flex justify-center p-6">
        <Card
          title={`Patient: ${patient.first_name} ${patient.last_name}`}
          className="w-full max-w-3xl rounded-2xl shadow-md"
        >
          <Descriptions bordered column={1} size="middle">
            <Descriptions.Item label="Patient Number">
              {patient.patient_number}
            </Descriptions.Item>
            <Descriptions.Item label="Age">{patient.age}</Descriptions.Item>
            <Descriptions.Item label="Date of Birth">
              {patient.date_of_birth}
            </Descriptions.Item>
            <Descriptions.Item label="Gender">
              {patient.gender === 'M' ? 'Male' : 'Female'}
            </Descriptions.Item>
            <Descriptions.Item label="Phone">
              {patient.phone_number}
            </Descriptions.Item>
            <Descriptions.Item label="Email">{patient.email}</Descriptions.Item>
            <Descriptions.Item label="Address">
              {patient.address}, {patient.city}, {patient.postal_code},{' '}
              {patient.country}
            </Descriptions.Item>

            <Descriptions.Item label="Emergency Contact">
              {patient.emergency_contact_name} (
              {patient.emergency_contact_relationship}) -{' '}
              {patient.emergency_contact_phone}
            </Descriptions.Item>

            <Descriptions.Item label="Blood Type">
              {patient.blood_type}
            </Descriptions.Item>

            <Descriptions.Item label="Allergies">
              {patient.allergies.length > 0
                ? patient.allergies.map((a, i) => (
                    <Tag color="red" key={i}>
                      {a}
                    </Tag>
                  ))
                : 'None'}
            </Descriptions.Item>

            <Descriptions.Item label="Medical Conditions">
              {patient.medical_conditions.length > 0
                ? patient.medical_conditions.map((c, i) => (
                    <Tag color="orange" key={i}>
                      {c}
                    </Tag>
                  ))
                : 'None'}
            </Descriptions.Item>

            <Descriptions.Item label="Current Medications">
              {patient.current_medications.length > 0
                ? patient.current_medications.map((m, i) => (
                    <Tag color="blue" key={i}>
                      {m}
                    </Tag>
                  ))
                : 'None'}
            </Descriptions.Item>

            <Descriptions.Item label="Insurance">
              {patient.dental_insurance_provider
                ? `${patient.dental_insurance_provider} (Policy: ${patient.insurance_policy_number})`
                : 'None'}
            </Descriptions.Item>

            <Descriptions.Item label="Insurance Expiry">
              {patient.insurance_expiry_date}
            </Descriptions.Item>

            <Descriptions.Item label="Preferred Language">
              {patient.preferred_language.toUpperCase()}
            </Descriptions.Item>

            <Descriptions.Item label="Status">
              <Tag color={patient.is_active ? 'green' : 'red'}>
                {patient.is_active ? 'Active' : 'Inactive'}
              </Tag>
              <Tag color={patient.is_verified ? 'blue' : 'orange'}>
                {patient.is_verified ? 'Verified' : 'Not Verified'}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label="Notes">
              {patient.notes || 'No notes'}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </div>
    )
  );
}
