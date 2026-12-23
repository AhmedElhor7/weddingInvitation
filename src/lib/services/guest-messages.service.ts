import 'server-only';
import { createClient } from '@/lib/supabase/server';
import type { PublicGuestMessage } from '@/types/guest-message';

interface ApprovedMessageRow {
  id: string;
  guest_name: string;
  message_text: string;
  created_at: string;
}

export async function getApprovedGuestMessages(): Promise<PublicGuestMessage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('get_approved_guest_messages');
  if (error) return [];

  const rows = (data as ApprovedMessageRow[] | null) ?? [];
  return rows.map((row) => ({
    id: String(row.id),
    guestName: row.guest_name,
    messageText: row.message_text,
    createdAt: row.created_at,
  }));
}
