import { NextResponse } from 'next/server';
import { submitRSVP } from '@/lib/services/rsvp.service';
import { validateRSVPInput } from '@/lib/validation/rsvp.schema';
import { getClientIp, isRateLimited } from '@/lib/utils/rate-limit';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (isRateLimited(`rsvp:${getClientIp(request)}`)) {
    return NextResponse.json(
      { error: 'تم إرسال عدة ردود مؤخرًا. يرجى المحاولة بعد قليل.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'البيانات المُرسلة غير صالحة.' }, { status: 400 });
  }

  const validation = validateRSVPInput(body);
  if (!validation.success || !validation.data) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    await submitRSVP(validation.data);
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'تعذّر تسجيل الردّ. يرجى المحاولة مرة أخرى.' },
      { status: 503 },
    );
  }
}
