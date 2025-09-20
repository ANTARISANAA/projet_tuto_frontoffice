import { createModal, useModalParams } from '../../../../../../core/modals';
import { addInvoicePaymentProducer } from '../../../../data/producers';
import PaymentForm from '../PaymentForm';

export type ExtraInvoiceData = {
  invoiceId: string;
  patientId: string;
  cabinetId: string;
};

export default function AddNewPayment() {
  const params = useModalParams<ExtraInvoiceData>();

  return (
    <PaymentForm producer={addInvoicePaymentProducer} extraData={params} />
  );
}

export const AddPaymentModal = createModal({
  key: 'new-payment',
  title: 'New payment',
  element: <AddNewPayment />,
  size: 'large',
});
