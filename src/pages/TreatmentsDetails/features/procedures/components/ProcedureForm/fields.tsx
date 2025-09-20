/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from 'react';
import { type Meta } from 'antd-form-builder';
import { useAsync } from 'react-async-states';
import { widgets } from '../../../../../../core/components/form/widgets';
import { FormRules } from '../../../../../../utils/validation/rules';
import { CCAMCodesProducer } from '../../../../data/producers';

export function useProcedureFields(): Meta {
  const { data: ccamCodes, isPending: isCCAMCodePending } = useAsync.auto({
    producer: CCAMCodesProducer,
  });

  console.log(
    ccamCodes
      ? ccamCodes.map((p: any) => ({
          value: p.id,
          label: p.code + ' | ' + p.description,
        }))
      : [],
  );

  return useMemo(
    () =>
      ({
        columns: 2,
        formItemLayout: { wrapperCol: 24 },
        gutter: 32,
        fields: [
          {
            key: 'ccam_code',
            label: 'CCAM Code',
            rules: [FormRules.required()],
            widget: widgets.refinedSelect,
            widgetProps: {
              placeholder: 'Enter CCAM code',
              options: ccamCodes
                ? ccamCodes.map((p: any) => ({
                    value: p.id,
                    label: p.code + ' | ' + p.description,
                  }))
                : [],
              disabled: isCCAMCodePending,
            },
          },
          {
            key: 'name',
            label: 'Procedure Name',
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter procedure name',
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
            key: 'tooth_numbers',
            label: 'Tooth Numbers',
            widget: widgets.refinedSelect, // multiple values
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter tooth numbers (e.g. 14, 15)',
              tokenSeparators: [',', ' '],
              mode: 'tags',
            },
          },
          {
            key: 'quadrant',
            label: 'Quadrant',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select quadrant',
              options: [
                { value: 'UPPER_LEFT', label: 'Upper Left' },
                { value: 'UPPER_RIGHT', label: 'Upper Right' },
                { value: 'LOWER_LEFT', label: 'Lower Left' },
                { value: 'LOWER_RIGHT', label: 'Lower Right' },
              ],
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
                { value: 'PLANNED', label: 'Planned' },
                { value: 'SCHEDULED', label: 'Scheduled' },
                { value: 'COMPLETED', label: 'Completed' },
                { value: 'CANCELLED', label: 'Cancelled' },
              ],
            },
          },
          {
            key: 'sequence_order',
            label: 'Sequence Order',
            widget: widgets.strictNumber,
            rules: [FormRules.required(), FormRules.numeric()],
            widgetProps: {
              placeholder: 'Enter sequence order',
              min: 1,
              step: 1,
            },
          },
          {
            key: 'planned_date',
            label: 'Planned Date',
            widget: widgets.datePicker,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'YYYY-MM-DD',
              format: 'YYYY-MM-DD',
            },
          },
          {
            key: 'estimated_cost',
            label: 'Estimated Cost',
            widget: widgets.strictNumber,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Enter estimated cost',
              min: 0.01,
              step: 0.01,
            },
          },
          {
            key: 'anesthesia_type',
            label: 'Anesthesia Type',
            widget: widgets.refinedSelect,
            rules: [FormRules.required()],
            widgetProps: {
              placeholder: 'Select anesthesia type',
              options: [
                { value: 'LOCAL', label: 'Local' },
                { value: 'GENERAL', label: 'General' },
                { value: 'NONE', label: 'None' },
              ],
            },
          },

          {
            key: 'notes',
            label: 'Medicine',
            widget: 'textarea',
            widgetProps: {
              placeholder: 'Medicine',
              rows: 3,
              maxLength: 500,
            },
          },
        ],
      }) as Meta,
    [ccamCodes, isCCAMCodePending],
  );
}
