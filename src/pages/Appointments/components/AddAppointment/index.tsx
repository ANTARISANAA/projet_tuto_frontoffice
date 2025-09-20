import { createModal } from '../../../../core/modals';
import i18n from '../../../../i18n';
import { addAppointmentProducer } from '../../data/producers';
import { messages } from '../../messages';
import AppointmentForm from '../AppointmentForm';

export default function AddNewAppointment() {
  return <AppointmentForm producer={addAppointmentProducer} />;
}

export const AddAppointmentModal = createModal({
  key: 'new-appointment',
  title: i18n.t(messages.addAppointment),
  element: <AddNewAppointment />,
  size: 'large',
});
