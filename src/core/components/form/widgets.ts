import FormBuilder from 'antd-form-builder';
import { DatePickerComponent } from './DatePickerComponents';
import RefinedSelect from './RefinedSelect';
import StrictInputNumber from './StrictInputNumber';
import { TimePickerComponent } from './TimePicker';

export const widgets = {
  secretInput: 'secret-input',
  strictNumber: 'strict-number',
  refinedSelect: 'refined-select',
  datePicker: 'date-picker',
  timePicker: 'time-picker',
};

try {
  FormBuilder.defineWidget(widgets.refinedSelect, RefinedSelect);
  FormBuilder.defineWidget(widgets.timePicker, TimePickerComponent);
  FormBuilder.defineWidget(widgets.strictNumber, StrictInputNumber);
  FormBuilder.defineWidget(widgets.datePicker, DatePickerComponent);
} catch (error) {
  console.log('Error registering form widgets:', error);
}

export default {};
