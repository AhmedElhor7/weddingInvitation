import 'server-only';
import { createClient } from '@/lib/supabase/server';
import type { RSVPCreateInput } from '@/types/rsvp';

export async function submitRSVP(input: RSVPCreateInput): Promise<string> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('submit_rsvp', {
    p_guest_name: input.guestName,
    p_attendance_status: input.attendanceStatus,
    p_message_text: input.messageText ?? null,
  });

  if (error) {
    throw new Error('تعذّر تسجيل الردّ. يرجى المحاولة مرة أخرى.');
  }

  return String(data);
}
