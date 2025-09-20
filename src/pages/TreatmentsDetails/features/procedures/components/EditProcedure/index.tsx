import { createModal, useModalParams } from '../../../../../../core/modals';
import { updateTreatmentProcedureProducer } from '../../../../data/producers';
import type { Procedure } from '../../../../type';
import PaymentForm from '../ProcedureForm';

export default function EditProcedure() {
  const params = useModalParams<{ procedure: Procedure }>();

  return (
    <PaymentForm
      producer={updateTreatmentProcedureProducer}
      initialValues={params.procedure}
    />
  );
}

export const EditProcedureModal = createModal({
  key: 'edit-procedure',
  title: 'Edit procedure',
  element: <EditProcedure />,
  size: 'large',
});
