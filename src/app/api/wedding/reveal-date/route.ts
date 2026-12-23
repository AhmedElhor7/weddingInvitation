import { NextResponse } from 'next/server';
import { getRevealedWeddingDate } from '@/lib/services/wedding-settings.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const revealDate = await getRevealedWeddingDate();
    return NextResponse.json(revealDate, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json(
      { error: 'تعذّر تحميل الموعد. يرجى المحاولة مرة أخرى.' },
      { status: 503 },
    );
  }
}
