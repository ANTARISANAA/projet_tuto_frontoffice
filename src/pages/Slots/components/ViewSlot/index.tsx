import { Descriptions, Space, Tag } from 'antd';
import { CalendarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { createModal, useModalParams } from '../../../../core/modals';
import { messages } from '../../messages';
import type { Slot } from '../../types';

export default function ViewSlot() {
  const { t } = useTranslation();
  const params = useModalParams<{ slot: Slot }>();

  const formatTime = (time: string) => {
    return time.slice(0, 5); // Remove seconds
  };

  const formatRecurringDays = (days: string[]) => {
    const dayMap: Record<string, string> = {
      MONDAY: t(messages.monday),
      TUESDAY: t(messages.tuesday),
      WEDNESDAY: t(messages.wednesday),
      THURSDAY: t(messages.thursday),
      FRIDAY: t(messages.friday),
      SATURDAY: t(messages.saturday),
      SUNDAY: t(messages.sunday),
    };
    return days.map((day) => dayMap[day]).join(', ');
  };

  return (
    <div className="p-4">
      <Descriptions column={1} bordered>
        <Descriptions.Item label={t(messages.startTime)}>
          <Space>
            <ClockCircleOutlined />
            {formatTime(params.slot.start_time)}
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label={t(messages.endTime)}>
          <Space>
            <ClockCircleOutlined />
            {formatTime(params.slot.end_time)}
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label={t(messages.duration)}>
          {params.slot.duration_minutes} {t(messages.minutes)}
        </Descriptions.Item>
        <Descriptions.Item label="Status">
          <Tag color={params.slot.is_available ? 'green' : 'red'}>
            {params.slot.is_available
              ? t(messages.available)
              : t(messages.unavailable)}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Type">
          <Tag color={params.slot.is_recurring ? 'blue' : 'default'}>
            {params.slot.is_recurring ? t(messages.isRecurring) : 'Unique'}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t(messages.recurringDays)}>
          {formatRecurringDays(params.slot.recurring_days)}
        </Descriptions.Item>
        <Descriptions.Item label={t(messages.recurringStartDate)}>
          <Space>
            <CalendarOutlined />
            {params.slot.recurring_start_date} -{' '}
            {params.slot.recurring_end_date}
          </Space>
        </Descriptions.Item>
        {params.slot.notes.length > 0 && (
          <Descriptions.Item label={t(messages.notes)}>
            {params.slot.notes}
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t(messages.createdAt)}>
          {new Date(params.slot.created_at).toLocaleDateString()}
        </Descriptions.Item>
        <Descriptions.Item label={t(messages.updatedAt)}>
          {new Date(params.slot.updated_at).toLocaleDateString()}
        </Descriptions.Item>
      </Descriptions>
    </div>
  );
}

export const ViewSlotModal = createModal({
  key: 'view-slot',
  title: 'Slot Details',
  element: <ViewSlot />,
  size: 'large',
});
