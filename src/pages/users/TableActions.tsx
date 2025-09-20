import { App, Button, Popconfirm, Tooltip } from 'antd';
import { DeleteFilled } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import EditUser from './EditUser';
import { deleteUserProducer, usersSource } from './data/producers';
import type { UserRecord } from './types';

export default function TableActions({ user }: { user: UserRecord }) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteUserProducer,
  });
  const { notification } = App.useApp();

  const handleDeleteUser = () => {
    runc({
      args: [{ userId: user?.id }],
      onSuccess: () => {
        notification.success({
          message: 'User deleted successfully',
        });
        usersSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete user',
        });
      },
    });
  };

  return (
    <div className="flex gap-2">
      <EditUser user={user} />
      <Tooltip title="Delete User">
        <Popconfirm
          title="Delete the user"
          description={`Are you sure you want to delete user ${user.username}?`}
          onConfirm={handleDeleteUser}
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
