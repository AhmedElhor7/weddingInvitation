function normalizePhoneNumber(phone: string): string | null {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 8 ? digits : null;
}

export function buildWhatsAppContactUrl(phone: string | null): string | null {
  if (!phone) return null;
  const normalized = normalizePhoneNumber(phone);
  return normalized ? `https://wa.me/${normalized}` : null;
}

export function buildWhatsAppShareUrl(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
}
