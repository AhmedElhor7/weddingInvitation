import type { WeddingDateFieldProps } from './WeddingDateField.types';

const inputClass =
  'w-full rounded-xl border border-champagne bg-ivory px-4 py-2.5 font-tajawal text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20';

export function WeddingDateField({
  weddingDate,
  weddingTime,
  onChange,
}: WeddingDateFieldProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">التاريخ الدقيق للزفاف</span>
        <input
          type="date"
          value={weddingDate ?? ''}
          onChange={(event) => onChange('weddingDate', event.target.value || null)}
          className={inputClass}
        />
      </label>
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">الوقت الرقمي للزفاف</span>
        <input
          type="time"
          value={weddingTime ?? ''}
          onChange={(event) => onChange('weddingTime', event.target.value || null)}
          className={inputClass}
        />
      </label>
    </div>
  );
}
