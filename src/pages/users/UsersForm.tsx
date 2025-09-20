import React from 'react';
import {
  App,
  Button,
  DatePicker,
  Form,
  Input,
  Select,
  Space,
  message,
} from 'antd';
import type { Producer } from 'async-states';
import { useAsync } from 'react-async-states';
import { getUserData } from '../../config/auth/utils';
import { userRoles } from '../../utils/constants';
import { FormRules } from '../../utils/validation/rules';
import { usersSource } from './data/producers';
import type { User, UserFormPayload, UserFormValues } from './types';

const { Option } = Select;

interface UserFormModalProps {
  closeModal: () => void;
  producer: Producer<User, [UserFormPayload], Error>;
  initialValues?: Partial<UserFormValues>;
}

const UserFormModal: React.FC<UserFormModalProps> = ({
  closeModal,
  producer,
  initialValues,
}) => {
  const [form] = Form.useForm();
  const { notification } = App.useApp();
  const isEditMode = !!initialValues;

  const userData = getUserData();

  const handleCancel = () => {
    closeModal();
    form.resetFields();
  };

  const {
    isPending,
    source: { runc },
  } = useAsync({
    producer,
  });

  const onFinish = async (values: UserFormValues) => {
    if (values.password !== values.password_confirm) {
      message.error('Passwords do not match');
      return;
    }

    const payload = {
      ...values,
      id: initialValues?.id,
      date_of_birth: values.date_of_birth
        ? values.date_of_birth.format('YYYY-MM-DD')
        : null,
      cabinet: userData?.cabinet ?? '',
    };

    runc({
      args: [payload],
      onSuccess: () => {
        notification.success({
          message: isEditMode
            ? 'User updated successfully!'
            : 'User created successfully!',
        });
        form.resetFields();
        usersSource.run();
        closeModal?.();
      },
      onError: () => {
        notification.error({
          message: isEditMode
            ? 'Failed to update user'
            : 'Failed to create user',
        });
      },
    });
  };

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={onFinish}
      initialValues={initialValues}
    >
      <div className="max-h-96 overflow-y-auto">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Form.Item
            label="Username"
            name="username"
            rules={[FormRules.required()]}
          >
            <Input placeholder="dentist1" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[FormRules.required(), FormRules.email()]}
          >
            <Input placeholder="dentist@cabinet.fr" />
          </Form.Item>
          {!isEditMode && (
            <>
              <Form.Item
                label="Password"
                name="password"
                rules={[FormRules.required(), FormRules.password()]}
              >
                <Input.Password placeholder="********" />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="password_confirm"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm your password!' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error('Passwords do not match!'),
                      );
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="********" />
              </Form.Item>
            </>
          )}

          <Form.Item
            label="First Name"
            name="first_name"
            rules={[FormRules.required()]}
          >
            <Input placeholder="Dr. Jean" />
          </Form.Item>

          <Form.Item
            label="Last Name"
            name="last_name"
            rules={[FormRules.required()]}
          >
            <Input placeholder="Dupont" />
          </Form.Item>

          <Form.Item
            label="Phone Number"
            name="phone_number"
            rules={[FormRules.required()]}
          >
            <Input placeholder="0612345678" />
          </Form.Item>

          <Form.Item label="Date of Birth" name="date_of_birth">
            <DatePicker format="YYYY-MM-DD" className="w-full" />
          </Form.Item>

          <Form.Item label="Gender" name="gender">
            <Select placeholder="Select gender">
              <Option value="M">Male</Option>
              <Option value="F">Female</Option>
              <Option value="O">Other</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Role" name="role" rules={[FormRules.required()]}>
            <Select placeholder="Select user role">
              <Option value={userRoles.ASSISTANT}>Assistant</Option>
              <Option value={userRoles.DENTIST}>Dentist</Option>
              <Option value={userRoles.SECRETARY}>Secretary</Option>
            </Select>
          </Form.Item>
        </div>
      </div>
      <Form.Item className="mb-0">
        <Space className="w-full justify-end pr-2">
          <Button onClick={handleCancel}>Cancel</Button>
          <Button type="primary" htmlType="submit" disabled={isPending}>
            {isEditMode ? 'Update User' : 'Create User'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default UserFormModal;
