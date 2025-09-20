import { createSource } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { authSource } from '../../../config/auth/source';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import { accessTokenKey, tenantAccessKey } from '../../../utils/constants';
import type { User } from '../../users/types';
import type { LoginFormValues } from '../types';

export const loginSource = createSource<User, [LoginFormValues], ApiError>({
  key: 'login',
  producer: async ({ args }) => {
    const [data] = args;
    const response = (await API.post(ADMIN_API_PATHS.auth, data)) as {
      token: string;
      user: User;
    };
    const accessToken: string = response.token;
    await authSource.run(accessToken);
    await localStorage.setItem(accessTokenKey, accessToken);
    await localStorage.setItem('userData', JSON.stringify(response.user));

    const cabinet = response ? response.user.cabinet : null;
    const cabinetResponse = cabinet
      ? await API.get(ADMIN_API_PATHS.cabinets.getById(cabinet))
      : null;

    localStorage.setItem(tenantAccessKey, JSON.stringify(cabinetResponse));

    return response.user;
  },
});
