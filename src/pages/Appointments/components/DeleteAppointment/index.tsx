import { App, Button, Popconfirm } from 'antd';
import { DeleteFilled } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import {
  appointmentsSource,
  deleteAppointmentProducer,
} from '../../data/producers';

export default function DeleteAppointment({
  appointmentId,
}: {
  appointmentId: string;
}) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteAppointmentProducer,
  });
  const { notification } = App.useApp();

  const handleDeleteAppointment = () => {
    runc({
      args: [{ id: appointmentId }],
      onSuccess: () => {
        notification.success({
          message: 'Appointment deleted successfully',
        });
        appointmentsSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete this appointment',
        });
      },
    });
  };

  return (
    <Popconfirm
      title="Delete appointment"
      description={`Are you sure you want to delete this appointment?`}
      onConfirm={handleDeleteAppointment}
      okText="Yes"
      cancelText="No"
    >
      <Button
        icon={<DeleteFilled />}
        size="small"
        className="border-gray-300 text-gray-700"
      >
        Delete
      </Button>
    </Popconfirm>
  );
}
