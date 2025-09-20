import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs, { Dayjs } from 'dayjs';
import { useAsync } from 'react-async-states';
import type { ApiError } from '../../../../../../config/api';
import { getUserData } from '../../../../../../config/auth/utils';
import { useModal } from '../../../../../../core/modals';
import { ModalFooter } from '../../../../../../core/modals/AppModal';
import { treatmentProceduresSource } from '../../../../data/producers';
import type { Procedure, ProcedurePayload } from '../../../../type';
import type { ExtraInvoiceData } from '../AddProcedure';
import { useProcedureFields } from './fields';

type SubmitedProcedureFormValues = Omit<ProcedurePayload, 'planned_date'> & {
  planned_date: Dayjs;
};

export default function ProcedureForm({
  producer,
  initialValues,
  isViewMode = false,
  extraData,
}: Readonly<{
  producer?: Producer<Procedure, [ProcedurePayload], ApiError>;
  initialValues?: Procedure;
  isViewMode?: boolean;
  extraData?: ExtraInvoiceData;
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
  const formFields = useProcedureFields();
  const cabinet = getUserData()?.cabinet;

  const isEditMode = !!initialValues;

  const handleSubmit = (values: SubmitedProcedureFormValues) => {
    const payload = {
      ...values,
      id: initialValues?.id,
      planned_date: values.planned_date.format('YYYY-MM-DD'),
      treatment_plan: (extraData?.treatmentPlanId ??
        initialValues?.treatment_plan) as string,
      cabinet,
    };

    runc({
      args: [payload],
      onError: ({ data }) => {
        notification.error({
          message: isEditMode
            ? 'Error while updating procedure'
            : 'Error while adding new procedure',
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
            ? 'Procedure updated succefully!'
            : 'Procedure added successfully!',
        });
        treatmentProceduresSource.runc({
          args: [{ planId: extraData?.treatmentPlanId as string }],
        });
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        planned_date: dayjs(initialValues.planned_date),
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
          <FormBuilder form={form} meta={formFields} disabled={isViewMode} />
        </div>
      </div>
      {!isViewMode && (
        <ModalFooter colSpan={6} okButtonProps={{ loading: isPending }} />
      )}
    </Form>
  );
}
