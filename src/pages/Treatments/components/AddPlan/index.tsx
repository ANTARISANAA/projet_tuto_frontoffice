import { createModal } from '../../../../core/modals';
import { addTreatmentPlanProducer } from '../../data/producers';
import PlanForm from '../PlanForm';

export default function AddNewPlan() {
  return <PlanForm producer={addTreatmentPlanProducer} />;
}

export const AddPlanModal = createModal({
  key: 'new-plan',
  title: 'New treatment plan',
  element: <AddNewPlan />,
  size: 'large',
});
