import { TimePicker, type TimePickerProps } from 'antd';

type TimePickerComponentProps = TimePickerProps;

export const TimePickerComponent = ({ ...props }: TimePickerComponentProps) => {
  return <TimePicker format="HH:mm" {...props} />;
};
