import 'server-only';
import { requireAdmin } from '@/lib/supabase/admin';
import { getFullWeddingSettings } from '@/lib/services/wedding-settings.service';
import type { AdminGuestMessage, ApprovalStatus } from '@/types/guest-message';
import type { RSVPRecord } from '@/types/rsvp';
import type { AdminDashboardData } from '@/types/admin';

interface RSVPRow {
  id: string;
  guest_name: string;
  attendance_status: 'yes' | 'no';
  created_at: string;
}

interface MessageRow {
  id: string;
  rsvp_id: string;
  message_text: string;
  approval_status: ApprovalStatus;
  created_at: string;
  reviewed_at: string | null;
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Unauthorized');

  const [settings, rsvpResult, messageResult] = await Promise.all([
    getFullWeddingSettings(),
    admin
      .from('rsvps')
      .select('id, guest_name, attendance_status, created_at')
      .order('created_at', { ascending: false }),
    admin
      .from('guest_messages')
      .select('id, rsvp_id, message_text, approval_status, created_at, reviewed_at')
      .order('created_at', { ascending: false }),
  ]);

  if (rsvpResult.error) throw new Error('تعذّر تحميل سجلات الحضور.');
  if (messageResult.error) throw new Error('تعذّر تحميل الرسائل.');

  const rsvpRows = (rsvpResult.data as RSVPRow[] | null) ?? [];
  const messageRows = (messageResult.data as MessageRow[] | null) ?? [];
  const guestNameById = new Map(rsvpRows.map((row) => [row.id, row.guest_name]));
  const messageByRsvpId = new Map<string, string>();

  const messages: AdminGuestMessage[] = messageRows.map((row) => {
    if (!messageByRsvpId.has(row.rsvp_id)) messageByRsvpId.set(row.rsvp_id, row.message_text);
    return {
      id: row.id,
      rsvpId: row.rsvp_id,
      guestName: guestNameById.get(row.rsvp_id) ?? 'ضيف',
      messageText: row.message_text,
      approvalStatus: row.approval_status,
      createdAt: row.created_at,
      reviewedAt: row.reviewed_at,
    };
  });

  const rsvps: RSVPRecord[] = rsvpRows.map((row) => ({
    id: row.id,
    guestName: row.guest_name,
    attendanceStatus: row.attendance_status,
    createdAt: row.created_at,
    messageText: messageByRsvpId.get(row.id) ?? null,
  }));

  return { settings, rsvps, messages };
}

export async function deleteRSVPRecord(rsvpId: string): Promise<void> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Unauthorized');

  const { error } = await admin.from('rsvps').delete().eq('id', rsvpId);
  if (error) throw new Error('تعذّر حذف السجل.');
}

export async function updateMessageApproval(
  messageId: string,
  approvalStatus: ApprovalStatus,
): Promise<void> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Unauthorized');

  const { error } = await admin
    .from('guest_messages')
    .update({ approval_status: approvalStatus, reviewed_at: new Date().toISOString() })
    .eq('id', messageId);

  if (error) throw new Error('تعذّر تحديث حالة الرسالة.');
}

export async function deleteMessageRecord(messageId: string): Promise<void> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Unauthorized');

  const { error } = await admin.from('guest_messages').delete().eq('id', messageId);
  if (error) throw new Error('تعذّر حذف الرسالة.');
}
