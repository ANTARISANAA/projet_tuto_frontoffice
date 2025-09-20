import { App, Button, Popconfirm, Tooltip } from 'antd';
import { DeleteFilled, EditOutlined } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { useModal } from '../../../../core/modals';
import {
  deleteTreatmentProcedureProducer,
  treatmentProceduresSource,
} from '../../data/producers';
import type { Procedure } from '../../type';
import { EditProcedureModal } from './components/EditProcedure';

export default function TableActions({
  procedure,
}: Readonly<{ procedure: Procedure }>) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteTreatmentProcedureProducer,
  });
  const { notification } = App.useApp();
  const modal = useModal();
  const handleDeleteProcedure = () => {
    runc({
      args: [{ id: procedure.id }],
      onSuccess: () => {
        notification.success({
          message: 'Procedure deleted successfully',
        });
        treatmentProceduresSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete procedure',
        });
      },
    });
  };

  return (
    <div className="flex gap-2">
      <Tooltip title="Edit procedure">
        <Button
          type="text"
          icon={<EditOutlined />}
          className="text-blue-600 hover:text-blue-800"
          onClick={() => modal.open(EditProcedureModal.key, { procedure })}
        />
      </Tooltip>{' '}
      <Tooltip title="Delete procedure">
        <Popconfirm
          title="Delete the procedure"
          description={`Are you sure you want to delete this treatment procedure?`}
          onConfirm={handleDeleteProcedure}
          okText="Yes"
          cancelText="No"
        >
          <Button
            type="text"
            icon={<DeleteFilled />}
            className="text-blue-600 hover:text-blue-800"
          />
        </Popconfirm>
      </Tooltip>
    </div>
  );
}
