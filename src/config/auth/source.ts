import { createSource } from 'async-states';
import { clearLocalStorage } from '../../utils';
import { ADMIN_API_PATHS } from '../../utils/apiPaths';
import { API } from '../api';
import { isAuthenticated, isTokenValid } from './utils';

export const authSource = createSource<boolean, [string | null]>({
  key: 'auth-verification',
  config: {
    initialValue: isAuthenticated(),
  },
  producer: ({ args }) => {
    const [token] = args;
    return isTokenValid(token);
  },
});

export const logoutSource = createSource<void>({
  key: 'auth-logout',
  producer: async () => {
    await API.post(ADMIN_API_PATHS.logout);
    authSource.run(null);
    clearLocalStorage();
  },
});
