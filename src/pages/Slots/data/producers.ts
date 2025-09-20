import { type Producer, createSource } from 'async-states';
import { API } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Slot } from '../types';

export const getSlotsListProducer: Producer<Slot[], [], Error> = async () => {
  const response = (await API.get(ADMIN_API_PATHS.appointments.time_slots)) as {
    results: Slot[];
  };
  return response.results;
};

export const slotsSource = createSource<Slot[], [], Error>({
  key: 'slots',
  producer: getSlotsListProducer,
});

// Add new slot
export const addSlotProducer: Producer<
  Slot,
  [
    {
      slot: Omit<Slot, 'id' | 'created_at' | 'updated_at'>;
    },
  ],
  Error
> = async ({ args: [{ slot }] }) =>
  await API.post(ADMIN_API_PATHS.appointments.time_slots, slot);

// Update slot
export const updateSlotProducer: Producer<
  Slot,
  [{ slot: Slot }],
  Error
> = async ({ args: [{ slot }] }) =>
  await API.put(`${ADMIN_API_PATHS.appointments.time_slots}${slot.id}/`, slot);

// Delete slot
export const deleteSlotProducer: Producer<
  void,
  [{ id: string }],
  Error
> = async ({ args: [{ id }] }) =>
  await API.delete(`${ADMIN_API_PATHS.appointments.time_slots}${id}/`);
