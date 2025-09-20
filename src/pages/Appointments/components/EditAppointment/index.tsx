import { createModal, useModalParams } from '../../../../core/modals';
import i18n from '../../../../i18n';
import { addAppointmentProducer } from '../../data/producers';
import { messages } from '../../messages';
import type { AppointmentFormValues } from '../../types';
import AppointmentForm from '../AppointmentForm';

export default function EditAppointment() {
  const params = useModalParams<{ appointment: AppointmentFormValues }>();

  return (
    <AppointmentForm
      producer={addAppointmentProducer}
      initialValues={params.appointment}
    />
  );
}

export const EditAppointmentModal = createModal({
  key: 'edit-appointment',
  title: i18n.t(messages.editAppointment),
  element: <EditAppointment />,
  size: 'large',
});
