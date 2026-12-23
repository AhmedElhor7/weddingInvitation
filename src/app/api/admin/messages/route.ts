import { NextResponse } from 'next/server';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';
import {
  deleteMessageRecord,
  getAdminDashboardData,
  updateMessageApproval,
} from '@/lib/services/admin.service';
import type { ApprovalStatus } from '@/types/guest-message';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }
  try {
    const data = await getAdminDashboardData();
    return NextResponse.json({ messages: data.messages });
  } catch {
    return NextResponse.json({ error: 'تعذّر تحميل الرسائل.' }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'البيانات غير صالحة.' }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const id = typeof record.id === 'string' ? record.id : '';
  const status = record.approvalStatus;
  if (!id || (status !== 'approved' && status !== 'rejected' && status !== 'pending')) {
    return NextResponse.json({ error: 'البيانات غير صالحة.' }, { status: 400 });
  }

  try {
    await updateMessageApproval(id, status as ApprovalStatus);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'تعذّر تحديث الرسالة.' }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'معرّف الرسالة مطلوب.' }, { status: 400 });

  try {
    await deleteMessageRecord(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'تعذّر حذف الرسالة.' }, { status: 503 });
  }
}
