import { type Producer, createSource } from 'async-states';
import { API } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { User, UserFormPayload } from '../types';

export const editUserProducer: Producer<
  User,
  [UserFormPayload],
  Error
> = async ({ args: [user] }) =>
  await API.put(ADMIN_API_PATHS.users.update(user?.id), user);
export const deleteUserProducer: Producer<
  void,
  [{ userId: string }],
  Error
> = async ({ args: [{ userId }] }) =>
  await API.delete(ADMIN_API_PATHS.users.delete(userId));

export const addUserProducer: Producer<
  User,
  [UserFormPayload],
  Error
> = async ({ args: [user] }) => await API.post(ADMIN_API_PATHS.users.add, user);

export const getUsersListProducer: Producer<User[], [], Error> = async () => {
  const response = (await API.get(ADMIN_API_PATHS.users.base)) as {
    results: User[];
  };
  return response.results;
};

export const usersSource = createSource<User[], [], Error>({
  key: 'users',
  producer: getUsersListProducer,
});
