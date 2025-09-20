import { type Producer, createSource } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { TreatmentPlan } from '../../TreatmentsDetails/type';
import type { TreatmentPlanPayload } from '../types';

export const treatmentPlansProducer: Producer<
  TreatmentPlan[],
  string[],
  ApiError
> = async ({ args: [patient] }) => {
  const response = (await API.get(
    `${ADMIN_API_PATHS.treatment.plans.base}?patient=${patient}`,
  )) as {
    results: TreatmentPlan[];
  };

  return response.results;
};

export const treatmentPlansSource = createSource<TreatmentPlan[], [], ApiError>(
  {
    key: 'treatment-plans',
    producer: treatmentPlansProducer,
  },
);

export const addTreatmentPlanProducer: Producer<
  TreatmentPlan,
  [TreatmentPlanPayload],
  ApiError
> = async ({ args: [plan] }) =>
  await API.post(ADMIN_API_PATHS.treatment.plans.base, plan);

export const updateTreatmentPlanProducer: Producer<
  TreatmentPlan,
  [TreatmentPlanPayload],
  ApiError
> = async ({ args: [plan] }) =>
  await API.put(ADMIN_API_PATHS.treatment.plans.update(plan.id), plan);

export const deleteTreatmentPlanProducer: Producer<
  void,
  [{ id: string }],
  ApiError
> = async ({ args: [{ id }] }) =>
  await API.delete(ADMIN_API_PATHS.treatment.plans.delete(id));
