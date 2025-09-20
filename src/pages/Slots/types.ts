export interface Slot {
  id: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  is_available: boolean;
  is_recurring: boolean;
  recurring_days: RecurringDay[];
  recurring_start_date: string | null;
  recurring_end_date: string | null;
  assigned_dentist: string;
  notes: string;
  cabinet: string;
  created_at: string;
  updated_at: string;
}

export type RecurringDay =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

export interface SlotFormValues {
  id?: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  is_available: boolean;
  is_recurring: boolean;
  recurring_days: RecurringDay[];
  recurring_start_date?: string | null;
  recurring_end_date?: string | null;
  assigned_dentist: string;
  notes?: string;
  cabinet?: string;
}
