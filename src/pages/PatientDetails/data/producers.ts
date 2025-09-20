import type { Producer } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Patient } from '../../Patients/types';

export const patientDetailsProducer: Producer<
  Patient,
  [{ patientId: string }],
  ApiError
> = async ({ args: [{ patientId }] }) =>
  await API.get(ADMIN_API_PATHS.patients.getById(patientId));
