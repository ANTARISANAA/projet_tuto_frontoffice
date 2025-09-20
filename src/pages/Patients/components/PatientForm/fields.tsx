import { useMemo } from 'react';
import { Divider } from 'antd';
import { type Meta } from 'antd-form-builder';
import dayjs, { Dayjs } from 'dayjs';
import { widgets } from '../../../../core/components/form/widgets';
import { FormRules } from '../../../../utils/validation/rules';

export function usePatientFields(): Meta {
  return useMemo(
    () =>
      ({
        columns: 2,
        formItemLayout: { wrapperCol: 24 },
        gutter: 32,
        fields: [
          {
            key: 'first_name',
            label: 'First Name',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'First Name',
              maxLength: 100,
            },
          },
          {
            key: 'last_name',
            label: 'Last Name',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Last Name',
              maxLength: 100,
            },
          },
          {
            key: 'date_of_birth',
            label: 'Date of Birth',
            rules: [FormRules.required()],
            widget: widgets.datePicker,
            widgetProps: {
              placeholder: 'Date of Birth',
              format: 'YYYY-MM-DD',
              disabledDate: (current: Dayjs) =>
                current && current > dayjs().endOf('day'),
            },
          },
          {
            key: 'gender',
            label: 'Gender',
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Gender',
              options: [
                { value: 'M', label: 'Male' },
                { value: 'F', label: 'Female' },
                { value: 'O', label: 'Other' },
              ],
            },
          },
          {
            key: 'phone_number',
            label: 'Phone Number',
            rules: [FormRules.required(), FormRules.phone()],
            widgetProps: {
              placeholder: 'Phone Number',
              maxLength: 17,
            },
          },
          {
            key: 'email',
            label: 'Email',
            rules: [FormRules.email()],
            widgetProps: {
              placeholder: 'Email',
              maxLength: 254,
            },
          },
          {
            key: 'address',
            label: 'Address',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Address',
              maxLength: 255,
            },
          },
          {
            key: 'city',
            label: 'City',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'City',
              maxLength: 100,
            },
          },
          {
            key: 'postal_code',
            label: 'Postal Code',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Postal Code',
              maxLength: 20,
            },
          },
          {
            key: 'country',
            label: 'Country',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Country',
              maxLength: 100,
            },
          },
          {
            key: 'blood_type',
            label: 'Blood Type',
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Blood Type',
              options: [
                { value: 'A+', label: 'A+' },
                { value: 'A-', label: 'A-' },
                { value: 'B+', label: 'B+' },
                { value: 'B-', label: 'B-' },
                { value: 'AB+', label: 'AB+' },
                { value: 'AB-', label: 'AB-' },
                { value: 'O+', label: 'O+' },
                { value: 'O-', label: 'O-' },
              ],
            },
          },
          {
            key: 'allergies',
            label: 'Allergies',
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Allergies',
              mode: 'tags',
              maxCount: 10,
            },
          },
          {
            key: 'medical_conditions',
            label: 'Medical Conditions',
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Medical Conditions',
              mode: 'tags',
              maxCount: 10,
            },
          },
          {
            key: 'current_medications',
            label: 'Current Medications',
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Current Medications',
              mode: 'tags',
              maxCount: 10,
            },
          },
          {
            key: 'dental_insurance_provider',
            label: 'Dental Insurance Provider',
            widgetProps: {
              placeholder: 'Dental Insurance Provider',
              maxLength: 100,
            },
          },
          {
            key: 'insurance_policy_number',
            label: 'Policy Number',
            widgetProps: {
              placeholder: 'Policy Number',
              maxLength: 50,
            },
          },
          {
            key: 'insurance_group_number',
            label: 'Group Number',
            widgetProps: {
              placeholder: 'Group Number',
              maxLength: 50,
            },
          },
          {
            key: 'insurance_expiry_date',
            label: 'Insurance Expiry Date',
            widget: widgets.datePicker,
            widgetProps: {
              placeholder: 'Insurance Expiry Date',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'notes',
            label: 'Notes',
            widget: 'textarea',
            widgetProps: {
              placeholder: 'Notes',
              rows: 3,
              maxLength: 500,
            },
          },
          {
            key: 'divider-01',
            colSpan: 2,
            render: () => (
              <Divider orientation="left">Emergency Contact</Divider>
            ),
          },
          {
            key: 'emergency_contact_name',
            label: 'Emergency Contact Name',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Emergency Contact Name',
              maxLength: 100,
            },
          },
          {
            key: 'emergency_contact_phone',
            label: 'Emergency Contact Phone',
            rules: [FormRules.required(), FormRules.phone()],
            widgetProps: {
              placeholder: 'Emergency Contact Phone',
              maxLength: 17,
            },
          },
          {
            key: 'emergency_contact_relationship',
            label: 'Relationship with Emergency Contact',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Relationship with Emergency Contact',
              maxLength: 50,
            },
          },
        ],
      }) as Meta,
    [],
  );
}
