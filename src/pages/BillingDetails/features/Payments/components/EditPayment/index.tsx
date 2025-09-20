import { createModal, useModalParams } from '../../../../../../core/modals';
import { updateInvoicePaymentProducer } from '../../../../data/producers';
import type { PaymentFormValues } from '../../../../types';
import PaymentForm from '../PaymentForm';

export default function EditPayment() {
  const params = useModalParams<{ payment: PaymentFormValues }>();

  return (
    <PaymentForm
      producer={updateInvoicePaymentProducer}
      initialValues={params.payment}
    />
  );
}

export const EditPaymentModal = createModal({
  key: 'edit-payment',
  title: 'Edit payment',
  element: <EditPayment />,
  size: 'large',
});
