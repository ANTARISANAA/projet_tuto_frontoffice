import type { Dayjs } from 'dayjs';

export interface User {
  id?: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  phone_number: string;
  specialty?: string[] | null;
  cabinet: string | null;
  education: string;
  experience_years: number;
  gender: string;
  license_number: string;
  specialties: string[];
  is_active: boolean;
  is_verified: boolean;
}

export interface UserRecord extends User {
  id: string;
  date_of_birth: Dayjs | null;
}

export interface UserFormValues extends User {
  id: string;
  password: string;
  password_confirm: string;
  date_of_birth: Dayjs | null;
}
export interface UserFormPayload extends User {
  id?: string;
  password: string;
  password_confirm: string;
  date_of_birth: string | null;
}
