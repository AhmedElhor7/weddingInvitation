import { redirect } from 'next/navigation';
import { AdminLogin } from '@/components/admin/authentication/AdminLogin/AdminLogin';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

interface AdminLoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const user = await getAuthenticatedAdminUser();
  if (user) redirect('/admin');

  const params = await searchParams;
  return <AdminLogin initialError={params.error ?? null} />;
}
