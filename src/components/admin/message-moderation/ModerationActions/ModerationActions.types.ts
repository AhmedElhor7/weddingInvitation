import type { ApprovalStatus } from '@/types/guest-message';

export interface ModerationActionsProps {
  status: ApprovalStatus;
  onApprove: () => void;
  onReject: () => void;
  onDelete: () => void;
}
