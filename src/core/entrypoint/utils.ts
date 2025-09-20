import { tenantAccessKey } from '../../utils/constants';

export interface Cabinet {
  id?: string;
  name: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  phone: string;
  email: string;
  website: string;
  specialties: string[] | null;
  business_hours: { [day: string]: { start: string; end: string } } | null;
  timezone: string;
  currency: string;
  is_active: boolean;
}

export function getTenantData(): Cabinet | null {
  const userData = localStorage.getItem(tenantAccessKey);
  return userData ? JSON.parse(userData) : null;
}
