import React from 'react';
import { Card, Table, Tag } from 'antd';
import { useAsync } from 'react-async-states';
import { getUserRole } from '../../config/auth/utils';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { userRoles } from '../../utils/constants';
import AddUser from './AddUser';
import TableActions from './TableActions';
import { usersSource } from './data/producers';
import type { User, UserRecord } from './types';

const columns = [
  {
    title: 'Username',
    dataIndex: 'username',
    key: 'username',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Name',
    key: 'name',
    render: (_: unknown, record: User) => (
      <span>
        {record.first_name} {record.last_name}
      </span>
    ),
  },
  {
    title: 'Role',
    dataIndex: 'role',
    key: 'role',
    render: (role: string) => (
      <Tag
        color={role === 'DENTIST' ? 'blue' : 'green'}
        className="rounded-md px-3 py-1 text-sm"
      >
        {role}
      </Tag>
    ),
  },
  {
    title: 'Phone',
    dataIndex: 'phone_number',
    key: 'phone_number',
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (record: UserRecord) => <TableActions user={record} />,
  },
];
const Users: React.FC = () => {
  const { data, isSuccess, isPending, isError, error } = useAsync.auto({
    source: usersSource,
  });

  const tableData = isSuccess
    ? data?.filter((user) => user.role !== userRoles.ADMIN)
    : [];

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    isSuccess && (
      <div className="p-6">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            Users
          </h1>
          <AddUser />
        </div>
        <Card className="rounded-xl shadow-sm">
          <Table<User>
            dataSource={tableData}
            columns={columns}
            rowKey="username"
            pagination={false}
          />
        </Card>
      </div>
    )
  );
};

export default function UsersList() {
  const userRole = getUserRole();
  const hasAuthorization = userRole === userRoles.ADMIN;

  return hasAuthorization && <Users />;
}
