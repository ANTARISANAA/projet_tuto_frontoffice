/* eslint-disable @typescript-eslint/no-explicit-any */
import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs from 'dayjs';
import { useAsync } from 'react-async-states';
import { getUserData } from '../../../../config/auth/utils';
import { useModal } from '../../../../core/modals';
import { ModalFooter } from '../../../../core/modals/AppModal';
import { slotsSource } from '../../data/producers';
import type { Slot, SlotFormValues } from '../../types';
import { useSlotFields } from './fields';

export default function SlotForm({
  producer,
  initialValues,
  isViewMode = false,
}: Readonly<{
  producer?: Producer<
    Slot,
    [{ slot: Omit<Slot, 'id' | 'created_at' | 'updated_at'> }],
    Error
  >;
  initialValues?: SlotFormValues;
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
  const formFields = useSlotFields({ form });
  const cabinet = getUserData()?.cabinet;

  const isEditMode = !!initialValues;

  const handleSubmit = (values: any) => {
    const payload = {
      slot: {
        ...values,
        id: initialValues?.id,
        cabinet: cabinet ?? '',
        end_time: values.start_time
          ? values.start_time
              .add(values.duration_minutes || 0, 'minute')
              .format('HH:mm')
          : null,
        start_time: values.start_time.format('HH:mm'),
        recurring_start_date: values.recurring_start_date
          ? values.recurring_start_date.format('YYYY-MM-DD')
          : null,
        recurring_end_date: values.recurring_end_date
          ? values.recurring_end_date.format('YYYY-MM-DD')
          : null,
      },
    };

    runc({
      args: [payload],
      onError: () => {
        notification.error({
          message: isEditMode
            ? 'Erreur lors de la modification du créneau'
            : "Erreur lors de l'ajout du créneau",
        });
      },
      onSuccess: () => {
        notification.success({
          message: isEditMode
            ? 'Créneau modifié avec succès!'
            : 'Créneau ajouté avec succès!',
        });
        slotsSource.runc({});
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        recurring_end_date: initialValues.recurring_end_date
          ? dayjs(initialValues.recurring_end_date)
          : undefined,
        recurring_start_date: initialValues.recurring_start_date
          ? dayjs(initialValues.recurring_start_date)
          : undefined,
        start_time: initialValues.start_time
          ? dayjs(initialValues.start_time, 'HH:mm')
          : undefined,
        is_available: initialValues.is_available ?? true,
        is_recurring: initialValues.is_recurring ?? false,
        recurring_days: initialValues.recurring_days ?? [],
        duration_minutes: initialValues.duration_minutes ?? 15,
      }
    : {
        is_available: true,
        is_recurring: false,
        recurring_days: [],
        duration_minutes: 15,
      };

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
