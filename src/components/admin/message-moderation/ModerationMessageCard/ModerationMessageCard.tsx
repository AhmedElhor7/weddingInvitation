'use client';

import { ModerationActions } from '@/components/admin/message-moderation/ModerationActions/ModerationActions';
import type { ModerationMessageCardProps } from './ModerationMessageCard.types';

export function ModerationMessageCard({
  message,
  onStatusChange,
  onDelete,
}: ModerationMessageCardProps) {
  return (
    <li className="space-y-3 rounded-xl border border-champagne bg-ivory/85 p-4 shadow-frame">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-tajawal text-sm font-medium text-ink">{message.guestName}</p>
        <span className="rounded-full bg-cream px-3 py-1 font-tajawal text-xs text-olive">
          {message.approvalStatus === 'pending'
            ? 'قيد المراجعة'
            : message.approvalStatus === 'approved'
              ? 'معتمدة'
              : 'مرفوضة'}
        </span>
      </div>
      <p className="font-amiri text-lg leading-relaxed text-olive">«{message.messageText}»</p>
      <ModerationActions
        status={message.approvalStatus}
        onApprove={() => onStatusChange(message.id, 'approved')}
        onReject={() => onStatusChange(message.id, 'rejected')}
        onDelete={() => onDelete(message.id)}
      />
    </li>
  );
}
