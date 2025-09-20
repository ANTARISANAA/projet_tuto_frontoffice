import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { accessTokenKey, tenantAccessKey } from './constants';

export const clearLocalStorage = () => {
  localStorage.removeItem(accessTokenKey);
  localStorage.removeItem('userData');
  localStorage.removeItem(tenantAccessKey);
};

export const formatDate = (
  date: Dayjs | Date | string,
  format = 'DD-MM-YYYY',
) => {
  if (date) {
    return dayjs(date).format(format);
  }
  return '-';
};
