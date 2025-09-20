import { useMemo } from 'react';
import { Divider } from 'antd';
import { type Meta } from 'antd-form-builder';
import { useAsync } from 'react-async-states';
import { widgets } from '../../../../core/components/form/widgets';
import { userRoles } from '../../../../utils/constants';
import { FormRules } from '../../../../utils/validation/rules';
import { getPatientsProducer } from '../../../Appointments/data/producers';
import { getUsersListProducer } from '../../../users/data/producers';

export function usePlanFields(): Meta {
  const { data: patients, isPending: isPatientsPending } = useAsync.auto({
    producer: getPatientsProducer,
  });

  const { data: users, isPending: isUsersPending } = useAsync.auto({
    producer: getUsersListProducer,
  });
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
              placeholder: 'Enter patient ID',
              options: patients
                ? patients.map((p) => ({
                    value: p.id,
                    label: p.first_name + ' ' + p.last_name,
                  }))
                : [],
              disabled: isPatientsPending,
            },
          },
          {
            key: 'title',
            label: 'Title',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter treatment plan title',
            },
          },
          {
            key: 'description',
            label: 'Description',
            widget: 'textarea',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter description',
              rows: 3,
              maxLength: 500,
            },
          },
          {
            key: 'diagnosis',
            label: 'Diagnosis',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter diagnosis',
            },
          },
          {
            key: 'dentist',
            label: 'Dentiste assigné',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Dentiste assigné',
              options: users
                ? users
                    .filter((u) => u.role === userRoles.DENTIST)
                    .map((u) => ({ label: u.username, value: u.id }))
                : [],
              disabled: isUsersPending,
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
                { value: 'PROPOSED', label: 'Proposed' },
                { value: 'APPROVED', label: 'Approved' },
                { value: 'IN_PROGRESS', label: 'In Progress' },
                { value: 'COMPLETED', label: 'Completed' },
                { value: 'CANCELLED', label: 'Cancelled' },
              ],
            },
          },
          {
            key: 'priority',
            label: 'Priority',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select priority',
              options: [
                { value: 'LOW', label: 'Low' },
                { value: 'NORMAL', label: 'Normal' },
                { value: 'HIGH', label: 'High' },
              ],
            },
          },
          {
            key: 'proposed_start_date',
            label: 'Proposed Start Date',
            widget: widgets.datePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'YYYY-MM-DD',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'estimated_completion_date',
            label: 'Estimated Completion Date',
            widget: widgets.datePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'YYYY-MM-DD',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'estimated_total_cost',
            label: 'Estimated Total Cost',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter estimated cost',
              min: 0.01,
              step: 0.01,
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
            key: 'divider-01',
            colSpan: 2,
            render: () => (
              <Divider orientation="left">Optional Details</Divider>
            ),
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
    [isPatientsPending, isUsersPending, patients, users],
  );
}
