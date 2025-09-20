import { useMemo } from 'react';
import { type Meta } from 'antd-form-builder';
import { useAsync } from 'react-async-states';
import { useTranslation } from 'react-i18next';
import { widgets } from '../../../../core/components/form/widgets';
import { LOCAL_CURRENCY, userRoles } from '../../../../utils/constants';
import { FormRules } from '../../../../utils/validation/rules';
import { getUsersListProducer } from '../../../users/data/producers';
import { getPatientsProducer } from '../../data/producers';
import { messages } from '../../messages';

export function useAppointmentFields({
  isViewMode = false,
}: {
  isViewMode?: boolean;
}): Meta {
  const { t } = useTranslation();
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
            label: t(messages.patient),
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: t(messages.patient),
              options: patients
                ? patients.map((p) => ({
                    value: p.id,
                    label: p.first_name + ' ' + p.last_name,
                  }))
                : [],
              disabled: isPatientsPending || isViewMode,
            },
          },
          {
            key: 'appointment_type',
            label: t(messages.type),
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: t(messages.type),
              options: [
                { value: 'ROUTINE_CHECKUP', label: t(messages.consultation) },
                { value: 'CLEANING', label: t(messages.cleaning) },
                { value: 'IMPLANT', label: t(messages.implant) },
                { value: 'SURGERY', label: t(messages.surgery) },
                { value: 'EMERGENCY', label: t(messages.emergency) },
                { value: 'CONTROL', label: t(messages.control) },
              ],
            },
          },
          {
            key: 'priority',
            label: 'Priority',
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Priority',
              options: [
                { value: 'LOW', label: 'Low' },
                { value: 'NORMAL', label: 'Normal' },
                { value: 'HIGH', label: 'High' },
                { value: 'URGENT', label: 'Urgent' },
                { value: 'EMERGENCY', label: 'Emergency' },
              ],
            },
          },
          // {
          //   key: 'dentist',
          //   label: 'Asigned dentist',
          //   widget: widgets.refinedSelect,
          //   rules: [FormRules.required()],
          //   widgetProps: {
          //     placeholder: 'Asigned dentist',
          //     options: users
          //       ? users
          //           .filter((u) => u.role === userRoles.DENTIST)
          //           .map((u) => ({ label: u.username, value: u.id }))
          //       : [],
          //     disabled: isUsersPending || isViewMode,
          //   },
          // },
          {
            key: 'status',
            label: t(messages.status),
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: t(messages.status),
              options: [
                { value: 'SCHEDULED', label: t(messages.pending) },
                { value: 'CONFIRMED', label: t(messages.confirmed) },
                { value: 'CANCELLED', label: t(messages.cancelled) },
                { value: 'COMPLETED', label: t(messages.completed) },
              ],
            },
          },
          {
            key: 'reason',
            label: 'Reason',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Reason for appointment',
              maxLength: 500,
              rows: 3,
            },
          },
          {
            key: 'notes',
            label: t(messages.notes),
            widgetProps: {
              placeholder: t(messages.notes),
              maxLength: 500,
              rows: 4,
            },
          },
          {
            key: 'insurance_verified',
            label: 'Insurance Verified',
            widget: 'checkbox',
          },
          {
            key: 'estimated_cost',
            label: 'Estimated Cost',
            widget: widgets.strictNumber,
            widgetProps: {
              placeholder: 'Estimated cost',
              min: 0,
              step: 0.01,
              addonAfter: LOCAL_CURRENCY,
            },
          },
        ],
      }) as Meta,
    [t, patients, isPatientsPending, isViewMode, users, isUsersPending],
  );
}
