import type { Dayjs } from 'dayjs';

export interface Appointment {
  id: string;
  patient: string;
  dentist: string;
  appointment_date: Dayjs;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  appointment_type: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT' | 'EMERGENCY';
  status:
    | 'SCHEDULED'
    | 'CONFIRMED'
    | 'IN_PROGRESS'
    | 'COMPLETED'
    | 'CANCELLED'
    | 'NO_SHOW'
    | 'RESCHEDULED';
  reason: string;
  symptoms: string[];
  notes?: string;
  insurance_verified: boolean;
  estimated_cost?: number;
  reminder_sent: boolean;
  reminder_sent_at?: string;
  cancelled_at?: string;
  cancellation_reason?: string;
  cancelled_by?: string;
  rescheduled_from?: string;
  cabinet: string;
  created_at: string;
  updated_at: string;
  dentist_details: DentistDetails;
  patient_details: PatientDetails;
}

export interface AppointmentFormValues {
  id?: string;
  patient: string;
  appointment_date: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  appointment_type: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT' | 'EMERGENCY';
  status:
    | 'SCHEDULED'
    | 'CONFIRMED'
    | 'IN_PROGRESS'
    | 'COMPLETED'
    | 'CANCELLED'
    | 'NO_SHOW'
    | 'RESCHEDULED';
  reason: string;
  symptoms: string[];
  notes?: string;
  insurance_verified: boolean;
  estimated_cost?: number;
}

export interface Patient {
  id: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone_number: string;
  email: string;
}

export interface Slot {
  id: string;
  start_time: string;
  end_time: string;
  is_available: boolean;
  recurring_days: string[];
  recurring_start_date: string;
  recurring_end_date: string;
  duration_minutes: number;
}

interface PatientDetails {
  id: string;
  patient_number: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone_number: string;
  email: string;
}

interface DentistDetails {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  role: string; // restricts role to only "DENTIST"
}
