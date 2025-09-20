/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from 'react';
import { Divider, Form, type FormInstance } from 'antd';
import { type Meta } from 'antd-form-builder';
import type { Dayjs } from 'dayjs';
import { useAsync } from 'react-async-states';
import { widgets } from '../../../../core/components/form/widgets';
import { userRoles } from '../../../../utils/constants';
import { FormRules } from '../../../../utils/validation/rules';
import { getUsersListProducer } from '../../../users/data/producers';

export function useSlotFields({ form }: { form: FormInstance }): Meta {
  const { data: users, isPending: isUsersPending } = useAsync.auto({
    producer: getUsersListProducer,
  });
  const recuringStartDate = Form.useWatch('recurring_start_date', form);
  return useMemo(
    () =>
      ({
        columns: 2,
        formItemLayout: { wrapperCol: 24 },
        gutter: 32,
        fields: [
          {
            key: 'start_time',
            label: 'Start Time',
            widget: widgets.timePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'HH:MM',
              format: 'HH:mm',
            },
          },
          {
            key: 'duration_minutes',
            label: 'Duration (minutes)',
            rules: [FormRules.required()],
            widget: widgets.strictNumber,
            initialValue: 30,
            widgetProps: {
              placeholder: 'Duration in minutes',
              min: 15,
              max: 480,
              step: 15,
            },
          },
          {
            key: 'assigned_dentist',
            label: 'Assigned Dentist',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select dentist',
              options: users
                ? users
                    .filter((u) => u.role === userRoles.DENTIST)
                    .map((u) => ({ label: u.username, value: u.id }))
                : [],
              loading: isUsersPending,
              disabled: isUsersPending,
            },
          },
          {
            key: 'is_available',
            label: 'Available',
            widget: 'switch',
          },
          {
            key: 'is_recurring',
            label: 'Recurring',
            widget: 'switch',
          },
          {
            key: 'divider-01',
            colSpan: 2,
            render: () => <Divider orientation="left">Recurrence</Divider>,
          },
          {
            key: 'recurring_days',
            label: 'Recurring Days',
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Select days',
              mode: 'multiple',
              options: [
                { value: 'MONDAY', label: 'Monday' },
                { value: 'TUESDAY', label: 'Tuesday' },
                { value: 'WEDNESDAY', label: 'Wednesday' },
                { value: 'THURSDAY', label: 'Thursday' },
                { value: 'FRIDAY', label: 'Friday' },
                { value: 'SATURDAY', label: 'Saturday' },
                { value: 'SUNDAY', label: 'Sunday' },
              ],
            },
          },
          {
            key: 'recurring_start_date',
            label: 'Start Date',
            widget: widgets.datePicker,
            widgetProps: {
              placeholder: 'Start date',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'recurring_end_date',
            label: 'End Date',
            widget: widgets.datePicker,
            widgetProps: {
              placeholder: 'End date',
              format: 'YYYY-MM-DD',
              disabled: !recuringStartDate,
              disabledDate: (current: Dayjs) => {
                return (
                  recuringStartDate &&
                  current.isBefore(recuringStartDate, 'day')
                );
              },
            },
          },
          {
            key: 'notes',
            label: 'Notes',
            colSpan: 2,
            widget: 'textarea',
            widgetProps: {
              placeholder: 'Notes about the slot',
              rows: 3,
              maxLength: 500,
            },
          },
        ],
      }) as Meta,
    [isUsersPending, users, recuringStartDate],
  );
}
