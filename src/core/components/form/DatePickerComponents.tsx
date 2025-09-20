import { DatePicker } from 'antd';
import { type DatePickerProps } from 'antd/es/date-picker';

type DatePickerComponentProps = DatePickerProps;

export const DatePickerComponent = ({ ...props }: DatePickerComponentProps) => {
  console.log(props);

  return <DatePicker format="DD/MM/YYYY" {...props} />;
};
