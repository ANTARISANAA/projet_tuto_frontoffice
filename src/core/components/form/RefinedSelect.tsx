import { Select, type SelectProps } from 'antd';

export default function RefinedSelect({ ...props }: SelectProps) {
  return <Select showSearch allowClear optionFilterProp="label" {...props} />;
}
