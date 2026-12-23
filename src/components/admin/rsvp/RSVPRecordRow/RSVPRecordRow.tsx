'use client';

import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { approvedCopy } from '@/config/copy';
import type { RSVPRecordRowProps } from './RSVPRecordRow.types';

export function RSVPRecordRow({ record, onDelete }: RSVPRecordRowProps) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-champagne bg-ivory/80 px-4 py-3">
      <div className="space-y-1">
        <p className="font-tajawal text-sm font-medium text-ink">{record.guestName}</p>
        <p className="font-tajawal text-xs text-goldDark">
          {record.attendanceStatus === 'yes'
            ? approvedCopy.attendanceYes
            : approvedCopy.attendanceNo}
        </p>
        {record.messageText && (
          <p className="font-tajawal text-xs text-muted">«{record.messageText}»</p>
        )}
      </div>
      <GoldButton variant="outline" size="sm" onClick={() => onDelete(record.id)}>
        حذف
      </GoldButton>
    </li>
  );
}
