import { NextResponse } from 'next/server';
import { getPublicWeddingSettings } from '@/lib/services/wedding-settings.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await getPublicWeddingSettings();
  return NextResponse.json(settings, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
