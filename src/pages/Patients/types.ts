export interface Patient {
  id: string;
  user: Record<string, unknown> | null;
  patient_number: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: Gender;
  phone_number: string;
  email: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relationship: string;
  blood_type: string;
  allergies: string[];
  medical_conditions: string[];
  current_medications: string[];
  dental_insurance_provider: string;
  insurance_policy_number: string;
  insurance_group_number: string;
  insurance_expiry_date: string | null;
  preferred_language: string;
  communication_preferences: Record<string, unknown>;
  is_active: boolean;
  is_verified: boolean;
  notes: string;
  age: number;
  created_at: string;
  updated_at: string;
}
// Gender type
export type Gender = 'M' | 'F' | 'O';

// Patient form values interface
export interface PatientFormValues {
  id?: string;
  patient_number?: string;
  first_name: string;
  last_name: string;
  date_of_birth: string; // ISO date format: "YYYY-MM-DD"
  gender: Gender;
  phone_number: string;
  email: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relationship: string;
  blood_type?: string;
  allergies?: string[];
  medical_conditions?: string[];
  current_medications?: string[];
  dental_insurance_provider?: string;
  insurance_policy_number?: string;
  insurance_group_number?: string;
  insurance_expiry_date?: string | null;
  preferred_language?: string;
  communication_preferences?: Record<string, unknown>;
  is_active?: boolean;
  is_verified?: boolean;
  notes?: string;
}
