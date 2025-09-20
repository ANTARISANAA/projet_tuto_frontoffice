import { useState } from 'react';
import { Button, Modal, Tooltip } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import UserFormModal from './UsersForm';
import { editUserProducer } from './data/producers';
import type { UserRecord } from './types';

export default function EditUser({ user }: { user: UserRecord }) {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const formInitialValues = {
    ...user,
    date_of_birth: user?.date_of_birth ? dayjs(user.date_of_birth) : null,
  };
  const handleEditUser = () => {
    setModalVisible(true);
  };
  return (
    <>
      <Tooltip title="Edit User">
        <Button
          type="text"
          icon={<EditOutlined />}
          className="text-blue-600 hover:text-blue-800"
          onClick={handleEditUser}
        />
      </Tooltip>
      <Modal
        title={`Edit User: ${user.username}`}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        className="!w-1/2"
        destroyOnClose
      >
        <UserFormModal
          closeModal={() => setModalVisible(false)}
          producer={editUserProducer}
          initialValues={formInitialValues}
        />
      </Modal>
    </>
  );
}
