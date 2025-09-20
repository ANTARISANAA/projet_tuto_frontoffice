import { createModal } from '../../../../core/modals';
import { addSlotProducer } from '../../data/producers';
import SlotForm from '../SlotForm';

export default function AddNewSlot() {
  return <SlotForm producer={addSlotProducer} />;
}

export const AddSlotModal = createModal({
  key: 'new-slot',
  title: 'New slot',
  element: <AddNewSlot />,
  size: 'large',
});
