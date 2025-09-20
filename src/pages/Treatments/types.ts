export interface TreatmentPlanPayload {
  id?: string;
  patient: string; // patient UUID
  dentist: string; // dentist UUID
  title: string;
  description: string;
  diagnosis: string;
  status: 'PROPOSED' | 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  priority: 'LOW' | 'NORMAL' | 'HIGH';
  proposed_start_date: string; // YYYY-MM-DD
  estimated_completion_date: string; // YYYY-MM-DD
  estimated_total_cost: string; // decimal string
  insurance_coverage: string; // percentage as string (e.g., "80.00")
  notes?: string;
}
