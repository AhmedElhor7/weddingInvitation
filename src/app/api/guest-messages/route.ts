import { NextResponse } from 'next/server';
import { getApprovedGuestMessages } from '@/lib/services/guest-messages.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const messages = await getApprovedGuestMessages();
    return NextResponse.json({ messages }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ messages: [] }, { status: 200 });
  }
}
