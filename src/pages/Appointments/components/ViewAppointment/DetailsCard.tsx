import { Card, Tag } from 'antd';
import dayjs from 'dayjs';
import type { Appointment } from '../../types';

const AppointmentCard: React.FC<{ data: Appointment }> = ({ data }) => {
  return (
    <div className="py-3 pr-5">
      <Card
        title={`Appointment with ${data.patient_details.full_name}`}
        bordered={true}
        className="rounded-lg shadow-md"
        extra={
          <Tag color={data.status === 'CANCELLED' ? 'red' : 'green'}>
            {data.status}
          </Tag>
        }
      >
        <div className="flex flex-col gap-3">
          <p>
            <strong>Patient:</strong> {data.patient_details.full_name} (
            {data.patient_details.patient_number})
          </p>
          <p>
            <strong>Dentist:</strong>{' '}
            {`${data.dentist_details.first_name} ${data.dentist_details.last_name}`}
          </p>
          <p>
            <strong>Date:</strong>{' '}
            {dayjs(data.appointment_date).format('DD MMM YYYY')}
          </p>
          <p>
            <strong>Time:</strong> {data.start_time} - {data.end_time}
          </p>
          <p>
            <strong>Type:</strong>{' '}
            <Tag color="blue">{data.appointment_type}</Tag>
          </p>
          <p>
            <strong>Priority:</strong>{' '}
            <Tag color={data.priority === 'HIGH' ? 'red' : 'orange'}>
              {data.priority}
            </Tag>
          </p>
          {data.reason && (
            <p>
              <strong>Reason:</strong> {data.reason}
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AppointmentCard;
