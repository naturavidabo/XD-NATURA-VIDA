export type UserRole = 'ceo' | 'regional_manager' | 'hr_manager' | 'representative';
export type UserStatus = 'pending' | 'active' | 'blocked';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone_number: string | null;
  region: string;
  node_id: string | null;
  role: UserRole;
  status: UserStatus;
  created_at: string;
}
