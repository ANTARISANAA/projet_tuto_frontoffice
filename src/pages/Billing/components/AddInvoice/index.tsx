import { createModal } from '../../../../core/modals';
import { addInvoiceProducer } from '../../data/producers';
import InvoiceForm from '../InvoiceForm';

export default function AddNewInvoice() {
  return <InvoiceForm producer={addInvoiceProducer} />;
}

export const AddInvoiceModal = createModal({
  key: 'new-invoice',
  title: 'New invoice',
  element: <AddNewInvoice />,
  size: 'large',
});
