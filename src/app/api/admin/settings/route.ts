import { NextResponse } from 'next/server';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';
import {
  getFullWeddingSettings,
  saveFullWeddingSettings,
} from '@/lib/services/wedding-settings.service';
import { validateWeddingSettingsInput } from '@/lib/validation/wedding-settings.schema';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }
  try {
    return NextResponse.json({ settings: await getFullWeddingSettings() });
  } catch {
    return NextResponse.json({ error: 'تعذّر تحميل الإعدادات.' }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'البيانات غير صالحة.' }, { status: 400 });
  }

  const validation = validateWeddingSettingsInput(body);
  if (!validation.success || !validation.data) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const settings = await saveFullWeddingSettings(validation.data);
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ error: 'تعذّر حفظ الإعدادات.' }, { status: 503 });
  }
}
