import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs, { Dayjs } from 'dayjs';
import { useAsync } from 'react-async-states';
import type { ApiError } from '../../../../../../config/api';
import { useModal } from '../../../../../../core/modals';
import { ModalFooter } from '../../../../../../core/modals/AppModal';
import { invoicePaymentsSource } from '../../../../data/producers';
import type { Payment, PaymentFormValues } from '../../../../types';
import type { ExtraInvoiceData } from '../AddPayment';
import { usePaymentFields } from './fields';

type SubmitedPaymentFormValues = Omit<PaymentFormValues, 'payment_date'> & {
  payment_date: Dayjs;
};

export default function PaymentForm({
  producer,
  initialValues,
  isViewMode = false,
  extraData,
}: Readonly<{
  producer?: Producer<Payment, [PaymentFormValues], ApiError>;
  initialValues?: PaymentFormValues;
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
  const formFields = usePaymentFields();

  const isEditMode = !!initialValues;

  const handleSubmit = (values: SubmitedPaymentFormValues) => {
    const payload = {
      ...values,
      id: initialValues?.id,
      payment_date: values.payment_date.format('YYYY-MM-DD'),
      cabinet: extraData?.cabinetId ?? initialValues?.cabinet,
      patient: extraData?.patientId ?? initialValues?.patient,
      invoice: extraData?.invoiceId ?? initialValues?.invoice,
    };

    runc({
      args: [payload],
      onError: ({ data }) => {
        notification.error({
          message: isEditMode
            ? 'Error while updating payment'
            : 'Error while adding new payment',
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
            ? 'Payment updated succefully!'
            : 'PAyment added successfully!',
        });
        invoicePaymentsSource.runc({
          args: [{ invoiceId: extraData?.invoiceId as string }],
        });
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        payment_date: dayjs(initialValues.payment_date),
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
