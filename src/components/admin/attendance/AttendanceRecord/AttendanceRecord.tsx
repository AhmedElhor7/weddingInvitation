'use client';

import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import type { AttendanceRecordProps } from './AttendanceRecord.types';

export function AttendanceRecord({ record, onDelete }: AttendanceRecordProps) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-champagne bg-ivory/80 px-4 py-3">
      <div className="space-y-1">
        <p className="font-tajawal text-sm font-medium text-ink">{record.guestName}</p>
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
