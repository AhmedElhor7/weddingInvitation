import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { defaultWeddingSettings } from '@/config/wedding-defaults';
import type {
  WeddingRevealDate,
  WeddingSettingsFull,
  WeddingSettingsPublic,
  WeddingSettingsUpdateInput,
} from '@/types/wedding';

interface PublicSettingsRow {
  groom_name: string | null;
  bride_name: string | null;
  display_time_label: string | null;
  venue_name: string | null;
  venue_address: string | null;
  google_maps_url: string | null;
  contact_phone: string | null;
  whatsapp_number: string | null;
  invitation_content: string | null;
  closing_content: string | null;
  chatbot_public_info: string | null;
}

interface RevealDateRow {
  wedding_date: string | null;
  wedding_time: string | null;
  display_time_label: string | null;
}

interface FullSettingsRow extends PublicSettingsRow, RevealDateRow {
  id: number;
  updated_at: string | null;
}

function asSingle<T>(data: T | T[] | null): T | null {
  if (Array.isArray(data)) return data[0] ?? null;
  return data ?? null;
}

function toNullableText(value: string | null | undefined): string | null {
  if (value === null || value === undefined) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function mapPublicRow(row: PublicSettingsRow | null): WeddingSettingsPublic {
  if (!row) return defaultWeddingSettings;
  return {
    groomName: row.groom_name || defaultWeddingSettings.groomName,
    brideName: row.bride_name || defaultWeddingSettings.brideName,
    displayTimeLabel: row.display_time_label || defaultWeddingSettings.displayTimeLabel,
    venueName: toNullableText(row.venue_name),
    venueAddress: toNullableText(row.venue_address),
    googleMapsUrl: toNullableText(row.google_maps_url),
    contactPhone: toNullableText(row.contact_phone),
    whatsappNumber: toNullableText(row.whatsapp_number),
    invitationContent: row.invitation_content || defaultWeddingSettings.invitationContent,
    closingContent: row.closing_content || defaultWeddingSettings.closingContent,
    chatbotPublicInfo: toNullableText(row.chatbot_public_info),
  };
}

function normalizeTime(value: string | null): string | null {
  if (!value) return null;
  return value.slice(0, 5);
}

export async function getPublicWeddingSettings(): Promise<WeddingSettingsPublic> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc('get_public_wedding_settings');
    if (error) return defaultWeddingSettings;
    return mapPublicRow(asSingle<PublicSettingsRow>(data as PublicSettingsRow | PublicSettingsRow[]));
  } catch {
    return defaultWeddingSettings;
  }
}

export async function getRevealedWeddingDate(): Promise<WeddingRevealDate> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('get_revealed_wedding_date');
  if (error) {
    throw new Error('تعذّر تحميل الموعد. يرجى المحاولة مرة أخرى.');
  }
  const row = asSingle<RevealDateRow>(data as RevealDateRow | RevealDateRow[]);
  return {
    weddingDate: row?.wedding_date ?? null,
    weddingTime: normalizeTime(row?.wedding_time ?? null),
    displayTimeLabel: row?.display_time_label || defaultWeddingSettings.displayTimeLabel,
  };
}

export async function getFullWeddingSettings(): Promise<WeddingSettingsFull> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('wedding_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();

  if (error) throw new Error('تعذّر تحميل إعدادات الزفاف.');

  const row = (data as FullSettingsRow | null) ?? null;
  return {
    ...mapPublicRow(row),
    id: row?.id ?? 1,
    weddingDate: row?.wedding_date ?? null,
    weddingTime: normalizeTime(row?.wedding_time ?? null),
    updatedAt: row?.updated_at ?? null,
  };
}

export async function saveFullWeddingSettings(
  input: WeddingSettingsUpdateInput,
): Promise<WeddingSettingsFull> {
  const admin = createAdminClient();
  const payload = {
    id: 1,
    groom_name: input.groomName,
    bride_name: input.brideName,
    wedding_date: input.weddingDate || null,
    wedding_time: input.weddingTime || null,
    display_time_label: input.displayTimeLabel,
    venue_name: toNullableText(input.venueName),
    venue_address: toNullableText(input.venueAddress),
    google_maps_url: toNullableText(input.googleMapsUrl),
    contact_phone: toNullableText(input.contactPhone),
    whatsapp_number: toNullableText(input.whatsappNumber),
    invitation_content: input.invitationContent,
    closing_content: input.closingContent,
    chatbot_public_info: toNullableText(input.chatbotPublicInfo),
    updated_at: new Date().toISOString(),
  };

  const { error } = await admin.from('wedding_settings').upsert(payload, { onConflict: 'id' });
  if (error) throw new Error('تعذّر حفظ الإعدادات. يرجى المحاولة مرة أخرى.');
  return getFullWeddingSettings();
}
