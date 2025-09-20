import { createModal, useModalParams } from '../../../../core/modals';
import { updateSlotProducer } from '../../data/producers';
import type { Slot } from '../../types';
import SlotForm from '../SlotForm';

export default function EditSlot() {
  const params = useModalParams<{ slot: Slot }>();

  return <SlotForm producer={updateSlotProducer} initialValues={params.slot} />;
}

export const EditSlotModal = createModal({
  key: 'edit-slot',
  title: 'Edit Slot',
  element: <EditSlot />,
  size: 'large',
});
