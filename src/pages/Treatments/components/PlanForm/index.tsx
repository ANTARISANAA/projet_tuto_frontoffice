import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs, { Dayjs } from 'dayjs';
import { useAsync } from 'react-async-states';
import type { ApiError } from '../../../../config/api';
import { getUserData } from '../../../../config/auth/utils';
import { useModal } from '../../../../core/modals';
import { ModalFooter } from '../../../../core/modals/AppModal';
import type { TreatmentPlan } from '../../../TreatmentsDetails/type';
import { treatmentPlansSource } from '../../data/producers';
import type { TreatmentPlanPayload } from '../../types';
import { usePlanFields } from './fields';

type SubmitedPlanFormValues = Omit<
  TreatmentPlanPayload,
  'proposed_start_date'
> & {
  estimated_completion_date: Dayjs;
  proposed_start_date: Dayjs;
};

export default function PlanForm({
  producer,
  initialValues,
}: Readonly<{
  producer?: Producer<TreatmentPlan, [TreatmentPlanPayload], ApiError>;
  initialValues?: TreatmentPlanPayload;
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
  const formFields = usePlanFields();
  const cabinet = getUserData()?.cabinet;

  const isEditMode = !!initialValues;

  const handleSubmit = (values: SubmitedPlanFormValues) => {
    const payload = {
      ...values,
      id: initialValues?.id,
      estimated_completion_date:
        values.estimated_completion_date.format('YYYY-MM-DD'),
      proposed_start_date: values.proposed_start_date.format('YYYY-MM-DD'),
      cabinet,
    };

    runc({
      args: [payload],
      onError: ({ data }) => {
        notification.error({
          message: isEditMode
            ? 'Error while updating treatment plan'
            : 'Error while adding new treatment plan',
          description: data.errors.length > 0 && (
            <ul className="list-disc pl-5">
              {data.errors.map((field, idx) => (
                <li key={idx}>
                  <strong>{field.name}:</strong> {field.errors.join(', ')}
                </li>
              ))}
            </ul>
          ),
        });
      },
      onSuccess: () => {
        notification.success({
          message: isEditMode
            ? 'Plan updated succefully!'
            : 'Plan added successfully!',
        });
        treatmentPlansSource.run();
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        proposed_start_date: dayjs(initialValues.proposed_start_date),
        estimated_completion_date: dayjs(
          initialValues.estimated_completion_date,
        ),
      }
    : {};

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={formInitialValues}
    >
      <div className="max-h-[60vh] overflow-y-auto">
        <div className="pr-7">
          <FormBuilder form={form} meta={formFields} />
        </div>
      </div>
      <ModalFooter colSpan={6} okButtonProps={{ loading: isPending }} />
    </Form>
  );
}
