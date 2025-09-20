import { useState } from 'react';
import { App, Form } from 'antd';
import FormBuilder from 'antd-form-builder';
import type { Producer } from 'async-states';
import dayjs from 'dayjs';
import { useAsync } from 'react-async-states';
import { useTranslation } from 'react-i18next';
import { getUserData } from '../../../../config/auth/utils';
import { useModal } from '../../../../core/modals';
import { ModalFooter } from '../../../../core/modals/AppModal';
import { appointmentsSource } from '../../data/producers';
import { messages } from '../../messages';
import type { AppointmentFormValues } from '../../types';
import Slots from '../Slots';
import { useAppointmentFields } from './fields';

export interface AppointmentDateTime {
  start_time: string;
  end_time: string;
  appointment_date?: string;
  duration_minutes: number;
}

export default function AppointmentForm({
  producer,
  initialValues,
  isViewMode = false,
}: Readonly<{
  producer?: Producer<void, [AppointmentFormValues], Error>;
  initialValues?: AppointmentFormValues;
  isViewMode?: boolean;
}>) {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  const { notification } = App.useApp();
  const { close } = useModal();
  const cabinet = getUserData()?.cabinet;

  const [appointmentDateTime, setAppointmentDateTime] =
    useState<AppointmentDateTime | null>(
      initialValues
        ? {
            start_time: initialValues.start_time,
            end_time: initialValues.end_time,
            appointment_date: initialValues.appointment_date,
          }
        : null,
    );
  console.log(appointmentDateTime);

  const {
    isPending,
    source: { runc },
  } = useAsync({
    producer,
  });
  const formFields = useAppointmentFields({ isViewMode });

  const isEditMode = !!initialValues;

  const handleSubmit = (values: AppointmentFormValues) => {
    console.log(appointmentDateTime);

    const payload = {
      ...values,
      cabinet,
      ...appointmentDateTime,
      dentist: '37950ada-cc91-4988-b5d6-076e2761d18e',
      // start_time: appointmentDateTime.start_time.format('HH:mm'),
      // end_time: appointmentDateTime.end_time.format('HH:mm'),
    };
    // console.log(payload);

    runc({
      args: [payload],
      onError: () => {
        notification.error({
          message: t(
            messages[
              isEditMode ? 'errorAddingAppointment' : 'errorUpdatingAppointment'
            ],
          ),
        });
      },
      onSuccess: () => {
        notification.success({
          message: t(
            messages[
              isEditMode
                ? 'appointmentSuccessfullyUpdated'
                : 'appointmentSuccessfullyAdded'
            ],
          ),
        });
        appointmentsSource.run();
        close();
      },
    });
  };

  const formInitialValues = initialValues
    ? {
        ...initialValues,
        appointment_date: initialValues.appointment_date
          ? dayjs(initialValues.appointment_date)
          : undefined,
        start_time: initialValues.start_time
          ? dayjs(initialValues.start_time, 'HH:mm:ss')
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
        <div className="pb-5 pr-7">
          <FormBuilder form={form} meta={formFields} disabled={isViewMode} />
          <Slots
            setAppointmentDateTime={setAppointmentDateTime}
            initialTime={appointmentDateTime}
            isViewMode={isViewMode}
          />
        </div>
      </div>
      {!isViewMode && (
        <ModalFooter colSpan={6} okButtonProps={{ loading: isPending }} />
      )}
    </Form>
  );
}
