import { createModal, useModalParams } from '../../../../core/modals';
import type { Appointment } from '../../types';
import AppointmentCard from './DetailsCard';

export default function ViewAppointment() {
  const params = useModalParams<{ appointment: Appointment }>();

  return <AppointmentCard data={params.appointment} />;
}

export const ViewAppointmentModal = createModal({
  key: 'view-appointment-details',
  title: 'Appointment details',
  element: <ViewAppointment />,
  size: 'large',
});
