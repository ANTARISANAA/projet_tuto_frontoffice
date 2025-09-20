import type { User } from '../../pages/users/types';
import { accessTokenKey, userRoles } from '../../utils/constants';

export function isTokenValid(token: string | null): boolean {
  if (!token) {
    return false;
  }

  return true;
}

export function isAuthenticated(token?: string): boolean {
  const authorizationToken = token || localStorage.getItem(accessTokenKey);

  return isTokenValid(authorizationToken);
}

export function isUserDentist(): boolean {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData).role === userRoles.DENTIST : false;
}

export function getUserRole(): string | null {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData).role : null;
}

export function getUserData(): User | null {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
}
