/* eslint-disable @typescript-eslint/no-explicit-any */
import { type Producer, createSource } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Procedure, ProcedurePayload, TreatmentPlan } from '../type';

export const treatmentPlanDetailsProducer: Producer<
  TreatmentPlan,
  [{ planId: string }],
  ApiError
> = async ({ args: [{ planId }] }) =>
  await API.get(ADMIN_API_PATHS.treatment.plans.getById(planId));

export const treatmentProceduresProducer: Producer<
  Procedure[],
  { planId: string }[],
  ApiError
> = async ({ args: [{ planId }] }) => {
  const response = (await API.get(
    `${ADMIN_API_PATHS.treatment.procedures.base}?${planId}`,
  )) as {
    results: Procedure[];
  };

  return response.results;
};

export const treatmentProceduresSource = createSource<
  Procedure[],
  { planId: string }[],
  ApiError
>({
  key: 'treatment-procedure',
  producer: treatmentProceduresProducer,
});

export const addTreatmentProcedureProducer: Producer<
  Procedure,
  [ProcedurePayload],
  ApiError
> = async ({ args: [procedure] }) =>
  await API.post(ADMIN_API_PATHS.treatment.procedures.base, procedure);

export const updateTreatmentProcedureProducer: Producer<
  Procedure,
  [ProcedurePayload],
  ApiError
> = async ({ args: [procedure] }) =>
  await API.put(
    ADMIN_API_PATHS.treatment.procedures.update(procedure.id),
    procedure,
  );

export const deleteTreatmentProcedureProducer: Producer<
  void,
  [{ id: string }],
  ApiError
> = async ({ args: [{ id }] }) =>
  await API.delete(ADMIN_API_PATHS.treatment.procedures.delete(id));

export const CCAMCodesProducer: Producer<any, [], ApiError> = async () => {
  const response = (await API.get(ADMIN_API_PATHS.treatment.ccamCode)) as {
    results: any;
  };
  return response.results;
};
