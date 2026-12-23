import { NextResponse } from 'next/server';
import { getAuthenticatedAdminUser } from '@/lib/supabase/admin';
import { buildAdminExcelExport } from '@/lib/services/export.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await getAuthenticatedAdminUser())) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  try {
    const xml = await buildAdminExcelExport();
    return new NextResponse(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.ms-excel; charset=utf-8',
        'Content-Disposition': 'attachment; filename="wedding-guest-data.xls"',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'تعذّر تجهيز ملف التصدير.' }, { status: 503 });
  }
}
