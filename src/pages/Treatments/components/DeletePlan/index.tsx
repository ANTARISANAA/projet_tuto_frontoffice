import { App, Button, Popconfirm } from 'antd';
import { DeleteFilled } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import {
  deleteTreatmentPlanProducer,
  treatmentPlansSource,
} from '../../data/producers';

export default function DeletePlan({ planId }: Readonly<{ planId: string }>) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteTreatmentPlanProducer,
  });
  const { notification } = App.useApp();

  const handleDeletePlan = () => {
    runc({
      args: [{ id: planId }],
      onSuccess: () => {
        notification.success({
          message: 'Plan deleted successfully',
        });
        treatmentPlansSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete this plan',
        });
      },
    });
  };

  return (
    <Popconfirm
      title="Delete treatment"
      description={`Are you sure you want to delete this plan?`}
      onConfirm={handleDeletePlan}
      okText="Yes"
      cancelText="No"
    >
      <Button icon={<DeleteFilled />}>Delete</Button>
    </Popconfirm>
  );
}
