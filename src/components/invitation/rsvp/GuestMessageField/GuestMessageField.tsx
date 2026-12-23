import type { GuestMessageFieldProps } from './GuestMessageField.types';

export function GuestMessageField({ value, onChange }: GuestMessageFieldProps) {
  return (
    <label className="block space-y-2 text-right">
      <span className="font-tajawal text-sm font-medium text-olive">
        كلمة تهنئة أو دعاء (اختياري)
      </span>
      <textarea
        name="messageText"
        rows={3}
        maxLength={1000}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="شاركنا دعاءً أو كلمة طيبة..."
        className="w-full resize-y rounded-xl border border-champagne bg-ivory px-4 py-3 font-tajawal text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
    </label>
  );
}
