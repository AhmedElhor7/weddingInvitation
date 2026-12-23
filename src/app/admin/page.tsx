import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/admin/AdminDashboard/AdminDashboard';
import { defaultWeddingSettings } from '@/config/wedding-defaults';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';
import { getAdminDashboardData } from '@/lib/services/admin.service';
import type { AdminDashboardData } from '@/types/admin';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getAuthenticatedAdminUser();
  if (!user || !user.email) redirect('/admin/login');

  const fallback: AdminDashboardData = {
    settings: { ...defaultWeddingSettings, id: 1, weddingDate: null, weddingTime: null, updatedAt: null },
    rsvps: [],
    messages: [],
  };

  try {
    const data = await getAdminDashboardData();
    return <AdminDashboard email={user.email} initialData={data} />;
  } catch {
    return (
      <AdminDashboard
        email={user.email}
        initialData={fallback}
        initialError="تعذّر الاتصال بقاعدة البيانات. تأكد من تطبيق ترحيل قاعدة البيانات وإعدادات الخادم."
      />
    );
  }
}
