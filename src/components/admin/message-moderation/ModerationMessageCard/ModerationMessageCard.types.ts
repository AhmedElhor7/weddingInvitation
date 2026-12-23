import type { AdminGuestMessage, ApprovalStatus } from '@/types/guest-message';

export interface ModerationMessageCardProps {
  message: AdminGuestMessage;
  onStatusChange: (id: string, status: ApprovalStatus) => void;
  onDelete: (id: string) => void;
}
