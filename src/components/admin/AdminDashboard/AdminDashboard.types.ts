import type { AdminDashboardData } from '@/types/admin';

export interface AdminDashboardProps {
  email: string;
  initialData: AdminDashboardData;
  initialError?: string | null;
}
