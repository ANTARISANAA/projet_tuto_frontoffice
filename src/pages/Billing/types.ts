export interface InvoiceRecord {
  id: string;
  invoice_number: string;
  patient: string;
  treatment_plan: string;
  issue_date: string;
  due_date: string;
  payment_terms: string;
  subtotal: string;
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

export interface PatientDetails {
  id: string;
  patient_number: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone_number: string;
  email: string;
}

export type InvoicePayload = {
  id?: string;
  patient: string;
  treatment_plan: string;
  due_date: string;
  payment_terms: string;
  subtotal: string;
  tax_rate: string;
  discount_rate: string;
  insurance_provider: string;
  insurance_policy_number: string;
  insurance_coverage: string;
  notes: string;
};

export interface PaymentPayload {
  id?: string;
  invoice: string;
  patient: string;
  payment_date: string; // YYYY-MM-DD
  amount: string; // keep as string to match API
  method: 'CASH' | 'CARD' | 'CHECK' | 'TRANSFER' | 'INSURANCE' | 'OTHER';
  reference_number?: string;
  status?: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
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
