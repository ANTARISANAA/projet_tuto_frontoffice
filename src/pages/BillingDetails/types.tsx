import type { PatientDetails } from '../Billing/types';

export interface Invoice {
  id: string;
  invoice_number: string;
  patient: string;
  treatment_plan: string;
  issue_date: string; // ISO date string (YYYY-MM-DD)
  due_date: string; // ISO date string (YYYY-MM-DD)
  payment_terms: string;
  subtotal: string; // monetary value as string
  tax_rate: string;
  tax_amount: string;
  discount_rate: string;
  discount_amount: string;
  total_amount: string;
  insurance_provider: string;
  insurance_policy_number: string;
  insurance_coverage: string;
  insurance_amount: string;
  patient_responsibility: string;
  status:
    | 'DRAFT'
    | 'SENT'
    | 'PAID'
    | 'PARTIALLY_PAID'
    | 'OVERDUE'
    | 'CANCELLED'
    | 'WRITTEN_OFF';
  sent_date: string;
  paid_date: string | null;
  notes: string;
  internal_notes: string;
  cabinet: string;
  patient_details: PatientDetails;
}

export interface Payment {
  id: string;
  invoice: string;
  patient: string;
  payment_date: string; // ISO date (YYYY-MM-DD)
  amount: string; // could be number if you parse it
  method: 'CASH' | 'CARD' | 'CHECK' | 'INSURANCE' | 'THIRD_PARTY'; // assuming possible values
  reference_number: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'CANCELLED'; // extend as needed
  processed_date: string; // ISO datetime (YYYY-MM-DDTHH:mm:ssZ)
  check_number: string;
  card_last_four: string;
  transaction_id: string;
  insurance_provider: string;
  insurance_claim_number: string;
  third_party_name: string;
  third_party_reference: string;
  notes: string;
  cabinet: string;
}

export interface PaymentFormValues {
  id?: string;
  invoice?: string;
  patient?: string;
  payment_date: string; // YYYY-MM-DD
  amount: number;
  method: 'CASH' | 'CARD' | 'CHECK' | 'TRANSFER' | 'INSURANCE' | 'OTHER';
  reference_number?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  check_number?: string;
  card_last_four?: string;
  transaction_id?: string;
  insurance_provider?: string;
  insurance_claim_number?: string;
  third_party_name?: string;
  third_party_reference?: string;
  notes?: string;
  cabinet?: string;
}
