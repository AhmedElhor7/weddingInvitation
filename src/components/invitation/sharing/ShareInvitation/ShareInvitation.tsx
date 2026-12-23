'use client';

import { useState } from 'react';
import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { approvedCopy } from '@/config/copy';
import {
  copyInvitationUrl,
  getInvitationUrl,
  shareWithWebShare,
} from '@/lib/utils/share';
import { buildWhatsAppShareUrl } from '@/lib/utils/whatsapp';
import type { ShareInvitationProps } from './ShareInvitation.types';

export function ShareInvitation({
  title,
  groomName,
  brideName,
}: ShareInvitationProps) {
  const [status, setStatus] = useState<string | null>(null);

  const details = {
    title,
    text: `دعوة زفاف ${groomName} و${brideName}`,
    url: getInvitationUrl(),
  };

  const handleShare = async () => {
    const outcome = await shareWithWebShare(details);
    if (outcome === 'copied') setStatus('تم نسخ رابط الدعوة.');
    else if (outcome === 'unsupported') setStatus('تعذّر نسخ الرابط، يرجى نسخه من شريط العنوان.');
  };

  const handleWhatsApp = () => {
    window.open(buildWhatsAppShareUrl(details.text, details.url), '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    const outcome = await copyInvitationUrl(details.url);
    setStatus(
      outcome === 'copied'
        ? 'تم نسخ رابط الدعوة.'
        : 'تعذّر نسخ الرابط، يرجى نسخه من شريط العنوان.',
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 text-center">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GoldButton onClick={handleShare}>{approvedCopy.shareInvitation}</GoldButton>
        <GoldButton variant="outline" onClick={handleWhatsApp}>
          مشاركة عبر WhatsApp
        </GoldButton>
        <GoldButton variant="outline" size="sm" onClick={handleCopy}>
          نسخ الرابط
        </GoldButton>
      </div>
      {status && <p role="status" className="font-tajawal text-xs text-olive">{status}</p>}
    </div>
  );
}
