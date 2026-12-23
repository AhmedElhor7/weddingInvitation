import type { GuestNameFieldProps } from './GuestNameField.types';

export function GuestNameField({ value, onChange }: GuestNameFieldProps) {
  return (
    <label className="block space-y-2 text-right">
      <span className="font-tajawal text-sm font-medium text-olive">الاسم الكريم</span>
      <input
        type="text"
        name="guestName"
        required
        maxLength={120}
        autoComplete="name"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="اكتب اسمكم الكريم"
        className="w-full rounded-xl border border-champagne bg-ivory px-4 py-3 font-tajawal text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
    </label>
  );
}
