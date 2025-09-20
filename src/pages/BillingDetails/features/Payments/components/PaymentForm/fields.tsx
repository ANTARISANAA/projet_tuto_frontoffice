import { useMemo } from 'react';
import { Divider } from 'antd';
import { type Meta } from 'antd-form-builder';
import { widgets } from '../../../../../../core/components/form/widgets';
import { FormRules } from '../../../../../../utils/validation/rules';

export function usePaymentFields(): Meta {
  return useMemo(
    () =>
      ({
        columns: 2,
        formItemLayout: { wrapperCol: 24 },
        gutter: 32,
        fields: [
          {
            key: 'payment_date',
            label: 'Payment Date',
            widget: widgets.datePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'YYYY-MM-DD',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'amount',
            label: 'Amount',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter amount',
              min: 0.01,
              step: 0.01,
            },
          },
          {
            key: 'method',
            label: 'Payment Method',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select method',
              options: [
                { value: 'CASH', label: 'Cash' },
                { value: 'CARD', label: 'Credit/Debit Card' },
                { value: 'CHECK', label: 'Check' },
                { value: 'TRANSFER', label: 'Bank Transfer' },
                { value: 'INSURANCE', label: 'Insurance' },
                { value: 'OTHER', label: 'Other' },
              ],
            },
          },
          {
            key: 'reference_number',
            label: 'Reference Number',
            widgetProps: {
              placeholder: 'Enter reference number',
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
                { value: 'PENDING', label: 'Pending' },
                { value: 'COMPLETED', label: 'Completed' },
                { value: 'FAILED', label: 'Failed' },
                { value: 'CANCELLED', label: 'Cancelled' },
              ],
            },
          },

          {
            key: 'divider-01',
            colSpan: 2,
            render: () => (
              <Divider orientation="left">Optional Details</Divider>
            ),
          },

          {
            key: 'check_number',
            label: 'Check Number',
            rules: [FormRules.numeric()],
            widgetProps: {
              placeholder: 'Enter check number',
            },
          },
          {
            key: 'card_last_four',
            label: 'Card Last 4 Digits',
            rules: [FormRules.numeric()],
            widgetProps: {
              placeholder: 'XXXX',
              maxLength: 4,
            },
          },
          {
            key: 'transaction_id',
            label: 'Transaction ID',
            widgetProps: {
              placeholder: 'Transaction reference',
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
            key: 'insurance_claim_number',
            label: 'Insurance Claim Number',
            rules: [FormRules.numeric()],
            widgetProps: {
              placeholder: 'Claim reference',
            },
          },
          {
            key: 'third_party_name',
            label: 'Third Party Name',
            widgetProps: {
              placeholder: 'Enter third party name',
            },
          },
          {
            key: 'third_party_reference',
            label: 'Third Party Reference',
            widgetProps: {
              placeholder: 'Enter reference',
            },
          },
          {
            key: 'notes',
            label: 'Notes',
            widget: 'textarea',
            widgetProps: {
              placeholder: 'Additional notes',
              rows: 3,
              maxLength: 500,
            },
          },
        ],
      }) as Meta,
    [],
  );
}
