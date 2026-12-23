import { NextResponse } from 'next/server';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';
import { deleteRSVPRecord, getAdminDashboardData } from '@/lib/services/admin.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }
  try {
    const data = await getAdminDashboardData();
    return NextResponse.json({ rsvps: data.rsvps });
  } catch {
    return NextResponse.json({ error: 'تعذّر تحميل السجلات.' }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'معرّف السجل مطلوب.' }, { status: 400 });

  try {
    await deleteRSVPRecord(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'تعذّر حذف السجل.' }, { status: 503 });
  }
}
