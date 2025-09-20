import { App, Button, Popconfirm } from 'antd';
import { DeleteFilled } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { deleteSlotProducer, slotsSource } from '../../data/producers';

export default function DeleteSlot({ slotId }: { slotId: string }) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteSlotProducer,
  });
  const { notification } = App.useApp();

  const handleDeleteSlot = () => {
    runc({
      args: [{ id: slotId }],
      onSuccess: () => {
        notification.success({
          message: 'Time slot deleted successfully',
        });
        slotsSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete time slot',
        });
      },
    });
  };

  return (
    <Popconfirm
      title="Delete time slot"
      description={`Are you sure you want to delete this time slot?`}
      onConfirm={handleDeleteSlot}
      okText="Yes"
      cancelText="No"
    >
      <Button icon={<DeleteFilled />} className="flex items-center gap-2">
        Delete
      </Button>
    </Popconfirm>
  );
}
