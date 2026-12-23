export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface PublicGuestMessage {
  id: string;
  guestName: string;
  messageText: string;
  createdAt: string;
}

export interface AdminGuestMessage extends PublicGuestMessage {
  rsvpId: string;
  approvalStatus: ApprovalStatus;
  reviewedAt: string | null;
}
