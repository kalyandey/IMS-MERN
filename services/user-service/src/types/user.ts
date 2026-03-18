export enum UserRole {
  ADMIN = 'admin',
  EMPLOYEE = 'employee',
  MANAGER = 'manager',
}

export interface User {
  id: string;
  tenant_id: string;
  email: string;
  name: string;
  roles: UserRole[];
  status: string;
  created_at: string;
  updated_at: string;
}
