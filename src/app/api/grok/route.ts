import { NextResponse } from 'next/server';
import { askGrok } from '@/lib/grok/client';
import { buildAssistantSystemPrompt } from '@/lib/grok/prompts';
import {
  getPublicWeddingSettings,
  getRevealedWeddingDate,
} from '@/lib/services/wedding-settings.service';
import { validateChatRequest } from '@/lib/validation/chat.schema';
import { getClientIp, isRateLimited } from '@/lib/utils/rate-limit';

export const dynamic = 'force-dynamic';

const ARABIC_FALLBACK = 'عذرًا، المساعد غير متاح حاليًا. يرجى المحاولة بعد قليل.';

export async function POST(request: Request) {
  if (isRateLimited(`grok:${getClientIp(request)}`, 12, 10 * 60 * 1000)) {
    return NextResponse.json({
      reply: 'وصلت أسئلة كتير مؤخرًا، جرّب بعد شوية بإذن الله.',
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ reply: ARABIC_FALLBACK }, { status: 400 });
  }

  const validation = validateChatRequest(body);
  if (!validation.success || !validation.data) {
    return NextResponse.json({ reply: 'يرجى كتابة سؤال مختصر.' }, { status: 400 });
  }

  try {
    const settings = await getPublicWeddingSettings();
    const revealDate = validation.data.dateRevealed
      ? await getRevealedWeddingDate().catch(() => null)
      : null;
    const systemPrompt = buildAssistantSystemPrompt(settings, revealDate);
    const reply = await askGrok(systemPrompt, validation.data.message);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: ARABIC_FALLBACK });
  }
}
