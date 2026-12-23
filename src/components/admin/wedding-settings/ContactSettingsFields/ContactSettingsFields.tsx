import type { ContactSettingsFieldsProps } from './ContactSettingsFields.types';

const inputClass =
  'w-full rounded-xl border border-champagne bg-ivory px-4 py-2.5 font-tajawal text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20';

export function ContactSettingsFields({
  contactPhone,
  whatsappNumber,
  onChange,
}: ContactSettingsFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">رقم التواصل</span>
        <input
          type="tel"
          dir="ltr"
          value={contactPhone ?? ''}
          onChange={(event) => onChange('contactPhone', event.target.value)}
          className={`${inputClass} text-left`}
        />
      </label>
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">رقم WhatsApp</span>
        <input
          type="tel"
          dir="ltr"
          value={whatsappNumber ?? ''}
          onChange={(event) => onChange('whatsappNumber', event.target.value)}
          className={`${inputClass} text-left`}
        />
      </label>
    </div>
  );
}
