import { createModal, useModalParams } from '../../../../core/modals';
import type { Invoice } from '../../../BillingDetails/types';
import { updateInvoiceProducer } from '../../data/producers';
import InvoiceForm from '../InvoiceForm';

export default function EditInvoice() {
  const params = useModalParams<{ invoice: Invoice }>();

  return (
    <InvoiceForm
      producer={updateInvoiceProducer}
      initialValues={params.invoice}
    />
  );
}

export const EditInvoiceModal = createModal({
  key: 'edit-plan',
  title: 'Edit treatment plan',
  element: <EditInvoice />,
  size: 'large',
});
