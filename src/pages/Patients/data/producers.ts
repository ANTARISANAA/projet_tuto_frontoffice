import { type Producer, createSource } from 'async-states';
import { API } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Patient, PatientFormValues } from '../types';

export const patientsSource = createSource<Patient[], [], Error>({
  key: 'patients',
  producer: async () => {
    const response = (await API.get(ADMIN_API_PATHS.patients.base)) as {
      results: Patient[];
    };

    return response.results;
  },
});

export const addPatientProducer: Producer<
  void,
  [PatientFormValues],
  Error
> = async ({ args: [patient] }) =>
  await API.post(ADMIN_API_PATHS.patients.base, patient);

export const editPatientProducer: Producer<
  void,
  [PatientFormValues],
  Error
> = async ({ args: [patient] }) =>
  await API.put(ADMIN_API_PATHS.patients.update(patient.id), patient);
