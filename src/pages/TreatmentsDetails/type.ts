export interface Procedure {
  id: string;
  treatment_plan: string;
  ccam_code: string;
  name: string;
  description: string;
  tooth_numbers: string[];
  quadrant: string;
  status: 'PLANNED' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  sequence_order: number;
  planned_date: string;
  scheduled_date: string | null;
  completed_date: string | null;
  estimated_cost: string;
  actual_cost: string | null;
  anesthesia_type: string;
  medications_required: string[];
  contraindications: string[];
  notes: string;
  post_procedure_instructions: string;
  cabinet: string;
}

export interface TreatmentPlan {
  id: string;
  patient: string;
  dentist: string;
  cabinet: string;
  patient_details: {
    id: string;
    patient_number: string;
    first_name: string;
    last_name: string;
    full_name: string;
    phone_number: string;
    email: string;
  };
  dentist_details: {
    id: string;
    username: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    email: string;
    role: 'DENTIST' | string; // keep union if more roles possible
  };
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  diagnosis: string;
  status: 'PROPOSED' | 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';

  created_date: string;
  proposed_start_date: string;
  estimated_completion_date: string;
  actual_completion_date: string | null;
  approval_date: string | null;
  estimated_total_cost: string;
  insurance_coverage: string;
  patient_responsibility: string | null;
  notes: string;
  is_approved_by_patient: boolean;
}

export interface ProcedurePayload {
  id?: string;
  treatment_plan: string;
  ccam_code: string;
  name: string;
  description: string;
  tooth_numbers: string[];
  quadrant: 'UPPER_LEFT' | 'UPPER_RIGHT' | 'LOWER_LEFT' | 'LOWER_RIGHT';
  status: 'PLANNED' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  sequence_order: number;
  planned_date: string;
  estimated_cost: string;
  anesthesia_type: 'LOCAL' | 'GENERAL' | 'NONE';
  notes: string;
}
