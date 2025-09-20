import { type Producer, createSource } from 'async-states';
import { API } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Patient } from '../../Patients/types';
import type { Appointment, AppointmentFormValues, Slot } from '../types';

export const appointmentsSource = createSource<Appointment[], [], Error>({
  key: 'appointments',
  producer: async () => {
    const response = (await API.get(
      `${ADMIN_API_PATHS.appointments.base}appointments/`,
    )) as {
      results: Appointment[];
    };

    return response.results;
  },
});

export const addAppointmentProducer: Producer<
  void,
  [AppointmentFormValues],
  Error
> = async ({ args: [appointment] }) =>
  await API.post(
    `${ADMIN_API_PATHS.appointments.base}appointments/`,
    appointment,
  );

export const editAppointmentProducer: Producer<
  void,
  [AppointmentFormValues],
  Error
> = async ({ args: [appointment] }) =>
  await API.put(
    ADMIN_API_PATHS.appointments.update(appointment.id),
    appointment,
  );

export const getPatientsProducer: Producer<Patient[], [], Error> = async () => {
  const response = (await API.get(ADMIN_API_PATHS.patients.base)) as {
    results: Patient[];
  };

  return response.results;
};

export const getSlotsProducer: Producer<Slot[], [], Error> = async () => {
  const response = (await API.get(ADMIN_API_PATHS.appointments.time_slots)) as {
    results: Slot[];
  };

  return response.results;
};

export const deleteAppointmentProducer: Producer<
  void,
  [{ id: string }],
  Error
> = async ({ args: [{ id }] }) =>
  await API.delete(`${ADMIN_API_PATHS.appointments.base}appointments/${id}/`);
