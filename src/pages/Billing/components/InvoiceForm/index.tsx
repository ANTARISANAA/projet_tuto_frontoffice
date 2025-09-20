import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { useAsync } from 'react-async-states';
import type { ApiError } from '../../../../config/api';
import { getUserData } from '../../../../config/auth/utils';
import { useModal } from '../../../../core/modals';
import { ModalFooter } from '../../../../core/modals/AppModal';
import { invoicesSource } from '../../data/producers';
import type { InvoicePayload, InvoiceRecord } from '../../types';
import { useInvoiceFields } from './fields';

type SubmitedInvoiceFormValues = Omit<InvoicePayload, 'due_date'> & {
  due_date: Dayjs;
};

export default function InvoiceForm({
  producer,
  initialValues,
}: Readonly<{
  producer?: Producer<InvoiceRecord, [InvoicePayload], ApiError>;
  initialValues?: InvoicePayload;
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
  const formFields = useInvoiceFields({
    form,
  });
  const cabinet = getUserData()?.cabinet;

  const isEditMode = !!initialValues;

  const handleSubmit = (values: SubmitedInvoiceFormValues) => {
    const payload = {
      ...values,
      id: initialValues?.id,
      due_date: values.due_date.format('YYYY-MM-DD'),
      cabinet,
    };

    runc({
      args: [payload],
      onError: ({ data }) => {
        notification.error({
          message: isEditMode
            ? 'Error while updating invoice'
            : 'Error while adding new invoice',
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
            ? 'Invoice updated succefully!'
            : 'Invoice added successfully!',
        });
        invoicesSource.run();
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        due_date: dayjs(initialValues.due_date),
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
