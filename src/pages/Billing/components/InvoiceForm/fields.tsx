import { useMemo } from 'react';
import { Form, type FormInstance } from 'antd';
import { type Meta } from 'antd-form-builder';
import { useAsync } from 'react-async-states';
import { widgets } from '../../../../core/components/form/widgets';
import { FormRules } from '../../../../utils/validation/rules';
import { getPatientsProducer } from '../../../Appointments/data/producers';
import { treatmentPlansProducer } from '../../../Treatments/data/producers';

export function useInvoiceFields({ form }: { form: FormInstance }): Meta {
  const { data: patients, isPending: isPatientsPending } = useAsync.auto({
    producer: getPatientsProducer,
  });

  const patientId = Form.useWatch('patient', form);
  console.log(patientId, !!patientId);

  const { data: plans, isPending: isPlansPending } = useAsync.auto(
    {
      producer: treatmentPlansProducer,
      autoRunArgs: [patientId],
      condition: !!patientId,
    },
    [patientId],
  );

  return useMemo(
    () =>
      ({
        columns: 2,
        formItemLayout: { wrapperCol: 24 },
        gutter: 32,
        fields: [
          {
            key: 'patient',
            label: 'Patient',
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Select patient',
              options: patients
                ? patients.map((p) => ({
                    value: p.id,
                    label: p.first_name + ' ' + p.last_name,
                  }))
                : [],
              onChange: () => form.setFieldValue('treatment_plan', undefined),
              disabled: isPatientsPending,
            },
          },
          {
            key: 'treatment_plan',
            label: 'Treatment Plan',
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Select treatment plan',
              options: plans
                ? plans.map((tp) => ({
                    value: tp.id,
                    label: tp.title,
                  }))
                : [],
              disabled: isPlansPending || !patientId,
            },
          },
          {
            key: 'due_date',
            label: 'Due Date',
            widget: widgets.datePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'YYYY-MM-DD',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'status',
            label: 'Status',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select status',
              options: [
                { value: 'DRAFT', label: 'Draft' },
                { value: 'SENT', label: 'Sent to patient' },
                { value: 'PAID', label: 'Fully paid' },
                { value: 'PARTIALLY_PAID', label: 'Partially paid' },
                { value: 'OVERDUE', label: 'Past due date' },
                { value: 'CANCELLED', label: 'Cancelled' },
                { value: 'WRITTEN_OFF', label: 'Written off' },
              ],
            },
          },
          {
            key: 'payment_terms',
            label: 'Payment Terms',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter payment terms',
            },
          },
          {
            key: 'discount_rate',
            label: 'Discount rate',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter total amount',
              min: 0,
              max: 100,
              step: 0.01,
            },
          },
          {
            key: 'subtotal',
            label: 'Subtotal',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter subtotal amount',
              min: 0.01,
              step: 0.01,
            },
          },
          {
            key: 'tax_rate',
            label: 'Tax Rate (%)',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter tax percentage',
              min: 0,
              max: 100,
              step: 0.01,
            },
          },
          {
            key: 'insurance_provider',
            label: 'Insurance Provider',
            widgetProps: {
              placeholder: 'Enter insurance provider',
            },
          },
          {
            key: 'insurance_policy_number',
            label: 'Insurance Policy Number',
            widgetProps: {
              placeholder: 'Enter policy number',
            },
          },
          {
            key: 'insurance_coverage',
            label: 'Insurance Coverage (%)',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter insurance coverage percentage',
              min: 0,
              max: 100,
              step: 0.01,
            },
          },
          {
            key: 'notes',
            label: 'Notes',
            widget: 'textarea',
            widgetProps: {
              placeholder: 'Enter notes',
              rows: 3,
              maxLength: 500,
            },
          },
        ],
      }) as Meta,
    [form, isPatientsPending, isPlansPending, patientId, patients, plans],
  );
}
