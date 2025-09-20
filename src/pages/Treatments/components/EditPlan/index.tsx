import { createModal, useModalParams } from '../../../../core/modals';
import { updateTreatmentPlanProducer } from '../../data/producers';
import type { TreatmentPlanPayload } from '../../types';
import PaymentForm from '../PlanForm';

export default function EditPlan() {
  const params = useModalParams<{ plan: TreatmentPlanPayload }>();

  return (
    <PaymentForm
      producer={updateTreatmentPlanProducer}
      initialValues={params.plan}
    />
  );
}

export const EditPlanModal = createModal({
  key: 'edit-plan',
  title: 'Edit treatment plan',
  element: <EditPlan />,
  size: 'large',
});
