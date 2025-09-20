import { useState } from 'react';
import { Button, Card, Empty, Input, Space, Tag } from 'antd';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  EditOutlined,
  FileTextOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { useModal } from '../../core/modals';
import { AddSlotModal } from './components/AddSlot';
import DeleteSlot from './components/DeleteSlot';
import { EditSlotModal } from './components/EditSlot';
import { ViewSlotModal } from './components/ViewSlot';
import { slotsSource } from './data/producers';

export default function SlotsPage() {
  const modal = useModal();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'available' | 'unavailable'
  >('all');

  const {
    data: slots,
    isPending,
    isSuccess,
    isError,
    error,
  } = useAsync.auto({
    source: slotsSource,
  });

  const filteredSlots = isSuccess
    ? slots.filter((slot) => {
        const matchesSearch =
          slot.start_time?.includes(searchTerm) ||
          slot.end_time?.includes(searchTerm) ||
          slot.assigned_dentist
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          slot.notes.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'available' && slot.is_available) ||
          (statusFilter === 'unavailable' && !slot.is_available);

        return matchesSearch && matchesStatus;
      })
    : [];

  const formatTime = (time: string) => {
    return time.slice(0, 5); // Remove seconds
  };

  const formatRecurringDays = (days: string[]) => {
    const dayMap: Record<string, string> = {
      MONDAY: 'Mon',
      TUESDAY: 'Tue',
      WEDNESDAY: 'Wed',
      THURSDAY: 'Thu',
      FRIDAY: 'Fri',
      SATURDAY: 'Sat',
      SUNDAY: 'Sun',
    };
    return days.map((day) => dayMap[day]).join(', ');
  };

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    <div className="space-y-6">
      {isSuccess && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                Time Slots
              </h1>
            </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className="flex items-center gap-2"
              onClick={() => modal.open(AddSlotModal.key)}
            >
              Add Time Slot
            </Button>
          </div>

          {/* Search and Filters */}
          <Card>
            <div className="flex flex-wrap items-center gap-4">
              <Input
                prefix={<SearchOutlined className="text-gray-400" />}
                placeholder="Search time slots..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="min-w-[250px] flex-1"
              />
              <Space>
                <Button
                  type={statusFilter === 'all' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('all')}
                >
                  All ({slots.length})
                </Button>
                <Button
                  type={statusFilter === 'available' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('available')}
                >
                  Available ({slots.filter((s) => s.is_available).length})
                </Button>
                <Button
                  type={statusFilter === 'unavailable' ? 'primary' : 'default'}
                  onClick={() => setStatusFilter('unavailable')}
                >
                  Unavailable ({slots.filter((s) => !s.is_available).length})
                </Button>
              </Space>
            </div>
          </Card>

          {/* Slots List */}
          <div className="grid gap-4">
            {filteredSlots.map((slot) => (
              <Card
                key={slot.id}
                className="pt-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="text-lg font-semibold">
                        {formatTime(slot.start_time)} -{' '}
                        {formatTime(slot.end_time)}
                      </h3>
                      <Tag color={slot.is_available ? 'green' : 'red'}>
                        {slot.is_available ? 'Available' : 'Unavailable'}
                      </Tag>
                      <Tag color={slot.is_recurring ? 'blue' : 'default'}>
                        {slot.is_recurring ? 'Recurring' : 'One-time'}
                      </Tag>
                    </div>

                    <div className="grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                      <div className="space-y-1">
                        <p className="flex items-center gap-2">
                          <ClockCircleOutlined />
                          Duration: {slot.duration_minutes} minutes
                        </p>
                      </div>

                      <div className="space-y-1">
                        {slot.is_recurring && (
                          <>
                            <p>
                              <strong>Days:</strong>{' '}
                              {formatRecurringDays(slot.recurring_days)}
                            </p>
                            <p className="flex items-center gap-2">
                              <CalendarOutlined />
                              {slot.recurring_start_date} -{' '}
                              {slot.recurring_end_date}
                            </p>
                          </>
                        )}
                        {slot.notes && (
                          <p>
                            <strong>Notes:</strong> {slot.notes}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p>
                          <strong>Created At:</strong>{' '}
                          {new Date(slot.created_at).toLocaleDateString(
                            'en-US',
                          )}
                        </p>
                        <p>
                          <strong>Updated At:</strong>{' '}
                          {new Date(slot.updated_at).toLocaleDateString(
                            'en-US',
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="ml-4 flex gap-2">
                    <Button
                      icon={<FileTextOutlined />}
                      className="flex items-center gap-2"
                      onClick={() =>
                        modal.open(ViewSlotModal.key, { slot: slot })
                      }
                    >
                      View Details
                    </Button>
                    <Button
                      icon={<EditOutlined />}
                      className="flex items-center gap-2"
                      onClick={() =>
                        modal.open(EditSlotModal.key, { slot: slot })
                      }
                    >
                      Edit
                    </Button>
                    <DeleteSlot slotId={slot.id} />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredSlots.length === 0 && (
            <Card>
              <Empty description="No time slots found with these search criteria." />
            </Card>
          )}
        </>
      )}
    </div>
  );
}
