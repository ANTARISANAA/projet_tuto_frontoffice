import React, { useState } from 'react';
import { DatePicker, Divider, Form, Spin, Tag, message } from 'antd';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { useAsync } from 'react-async-states';
import { FormRules } from '../../../../utils/validation/rules';
import { getSlotsProducer } from '../../data/producers';
import type { AppointmentDateTime } from '../AppointmentForm';

// enable the plugin
dayjs.extend(isBetween);

interface Slot {
  id: string;
  start_time: string;
  end_time: string;
  is_available: boolean;
  recurring_days: string[];
  recurring_start_date: string;
  recurring_end_date: string;
  duration_minutes: number;
}

type SlotPickerProps = {
  setAppointmentDateTime: React.Dispatch<
    React.SetStateAction<AppointmentDateTime | null>
  >;
  initialTime: AppointmentDateTime | null;
  isViewMode?: boolean;
};

interface SelectedSlot {
  start_time: string;
  end_time: string;
  duration_minutes: number;
}

const getSlotsByDay = (
  slots: Slot[],
  date?: string,
  initialTime?: SelectedSlot,
): Slot[] => {
  const day = dayjs(date).format('dddd').toUpperCase();
  return slots.filter(
    (slot) =>
      slot.recurring_days.includes(day) &&
      ((initialTime?.start_time === slot.start_time &&
        initialTime?.end_time === slot.end_time) ||
        slot.is_available) &&
      date &&
      dayjs(date).isBetween(
        dayjs(slot.recurring_start_date),
        dayjs(slot.recurring_end_date),
        'day',
        '[]',
      ),
  );
};

function SlotPicker({
  setAppointmentDateTime,
  initialTime,
  isViewMode = false,
}: SlotPickerProps) {
  const [date, setDate] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(
    () => initialTime ?? null,
  );

  const { data } = useAsync.auto({
    producer: getSlotsProducer,
    events: {
      change: {
        handler({ state: { data } }) {
          if (initialTime) {
            const slotsByDate = getSlotsByDay(
              data ?? [],
              initialTime.appointment_date,
              initialTime,
            );
            setSlots(slotsByDate);
          }
        },
        status: 'success',
      },
    },
  });

  const handleDateChange = async (value: string | null) => {
    setDate(value);
    setSlots([]);
    setSelectedSlot(null);

    if (!value) return;

    setLoading(true);
    try {
      const slotsByDate = await getSlotsByDay(data ?? [], value);
      setSlots(slotsByDate);
    } catch (err) {
      message.error('Failed to load slots', err);
    } finally {
      setLoading(false);
    }
  };

  const onTagClick = async (slot: SelectedSlot) => {
    setSelectedSlot(slot);
    console.log(slot);
    setAppointmentDateTime({
      appointment_date: dayjs(date).format('YYYY-MM-DD') ?? '',
      end_time: selectedSlot?.end_time ?? '',
      start_time: selectedSlot?.start_time ?? '',
      duration_minutes: selectedSlot?.duration_minutes ?? 0,
    });
  };

  const isDatePickerDisabled =
    dayjs(initialTime?.appointment_date) < dayjs().startOf('day');

  return (
    <div className="mt-4 w-full">
      <Divider orientation="left">Select Slot</Divider>
      <div className="flex flex-col justify-start gap-2">
        <div className="w-1/3">
          <Form.Item
            name="appointment_date"
            label={'Appointment Date'}
            rules={[FormRules.required()]}
          >
            <DatePicker
              onChange={handleDateChange}
              value={date}
              disabledDate={(current: Dayjs) =>
                current && current < dayjs().startOf('day')
              }
              disabled={isDatePickerDisabled || isViewMode}
            />
          </Form.Item>
        </div>
        {!isDatePickerDisabled && (
          <>
            {loading ? (
              <div className="flex justify-center px-6">
                <Spin size="small" />
              </div>
            ) : slots.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                {slots.map((slot) => {
                  const isSelected =
                    selectedSlot?.start_time === slot.start_time &&
                    selectedSlot?.end_time === slot.end_time;
                  return (
                    <Tag
                      key={slot.id}
                      onClick={() =>
                        !isViewMode &&
                        onTagClick({
                          start_time: slot.start_time,
                          end_time: slot.end_time,
                          duration_minutes: slot.duration_minutes,
                        })
                      }
                      className={clsx(
                        'max-h-9 rounded-md px-4 py-1.5 text-sm transition',
                        {
                          'border-blue-600 bg-blue-600 text-white': isSelected,
                          'bg-gray-100 text-gray-700 hover:bg-blue-50':
                            !isSelected,
                          'cursor-pointer': !isViewMode,
                        },
                      )}
                    >
                      {slot.start_time.slice(0, 5)} -{' '}
                      {slot.end_time.slice(0, 5)}
                    </Tag>
                  );
                })}
              </div>
            ) : date ? (
              `No available slots for this date`
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

export default SlotPicker;
