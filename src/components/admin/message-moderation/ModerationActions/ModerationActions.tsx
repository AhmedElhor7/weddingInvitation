'use client';

import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import type { ModerationActionsProps } from './ModerationActions.types';

export function ModerationActions({
  status,
  onApprove,
  onReject,
  onDelete,
}: ModerationActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {status !== 'approved' && (
        <GoldButton size="sm" onClick={onApprove}>
          اعتماد
        </GoldButton>
      )}
      {status !== 'rejected' && (
        <GoldButton size="sm" variant="outline" onClick={onReject}>
          رفض
        </GoldButton>
      )}
      <GoldButton size="sm" variant="outline" onClick={onDelete}>
        حذف
      </GoldButton>
    </div>
  );
}
