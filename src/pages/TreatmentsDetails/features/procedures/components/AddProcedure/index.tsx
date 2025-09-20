import { createModal, useModalParams } from '../../../../../../core/modals';
import { addTreatmentProcedureProducer } from '../../../../data/producers';
import PaymentForm from '../ProcedureForm';

export type ExtraInvoiceData = {
  treatmentPlanId: string;
};

export default function AddNewProcedure() {
  const params = useModalParams<ExtraInvoiceData>();

  return (
    <PaymentForm producer={addTreatmentProcedureProducer} extraData={params} />
  );
}

export const AddProcedureModal = createModal({
  key: 'new-procedure',
  title: 'New treatment procedure',
  element: <AddNewProcedure />,
  size: 'large',
});
