import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs from 'dayjs';
import { useAsync } from 'react-async-states';
import { useModal } from '../../../../core/modals';
import { ModalFooter } from '../../../../core/modals/AppModal';
import { patientsSource } from '../../data/producers';
import type { PatientFormValues } from '../../types';
import { usePatientFields } from './fields';

export default function PatientForm({
  producer,
  initialValues,
  isViewMode = false,
}: Readonly<{
  producer?: Producer<void, [PatientFormValues], Error>;
  initialValues?: PatientFormValues;
  isViewMode?: boolean;
}>) {
  const [form] = Form.useForm();
  const { notification } = App.useApp();
  const { close } = useModal();
  const {
    isPending,
    source: { runc },
  } = useAsync({
    producer,
  });
  const formFields = usePatientFields();

  const isEditMode = !!initialValues;

  const handleSubmit = (values: PatientFormValues) => {
    const payload = {
      ...values,
      id: initialValues?.id,
      date_of_birth: values.date_of_birth
        ? values.date_of_birth.format('YYYY-MM-DD')
        : null,
      insurance_expiry_date: values.insurance_expiry_date
        ? values.insurance_expiry_date.format('YYYY-MM-DD')
        : null,
    };

    runc({
      args: [payload],
      onError: () => {
        notification.error({
          message: isEditMode
            ? 'Failed to update patient'
            : 'Failed to create patient',
        });
      },
      onSuccess: () => {
        notification.success({
          message: isEditMode
            ? 'Patient updated successfully!'
            : 'Patient created successfully!',
        });
        patientsSource.runc({});
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        date_of_birth: initialValues.date_of_birth
          ? dayjs(initialValues.date_of_birth)
          : undefined,
      }
    : undefined;

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={formInitialValues}
    >
      <div className="max-h-[60vh] overflow-y-auto">
        <div className="pr-7">
          <FormBuilder form={form} meta={formFields} disabled={isViewMode} />
        </div>
      </div>
      {!isViewMode && (
        <ModalFooter colSpan={6} okButtonProps={{ loading: isPending }} />
      )}
    </Form>
  );
}
