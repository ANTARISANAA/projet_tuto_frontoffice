import { useState } from 'react';
import { Button, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import UserFormModal from './UsersForm';
import { addUserProducer } from './data/producers';

export default function AddUser() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const handleAddUser = () => {
    setModalVisible(true);
  };

  return (
    <>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        size="large"
        onClick={handleAddUser}
      >
        Add User
      </Button>
      <Modal
        title="Add New User"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        className="!w-1/2"
        destroyOnClose
      >
        <UserFormModal
          closeModal={() => setModalVisible(false)}
          producer={addUserProducer}
        />
      </Modal>
    </>
  );
}
