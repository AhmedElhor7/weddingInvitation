import { approvedCopy } from '@/config/copy';
import type { AttendanceOptionsProps } from './AttendanceOptions.types';

const options = [
  { value: 'yes' as const, label: approvedCopy.attendanceYes },
  { value: 'no' as const, label: approvedCopy.attendanceNo },
];

export function AttendanceOptions({ value, onChange }: AttendanceOptionsProps) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 font-tajawal text-sm font-medium text-olive">هل ستشاركوننا؟</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-tajawal text-sm transition-colors ${
                selected
                  ? 'border-gold bg-champagne/40 text-goldDark'
                  : 'border-champagne bg-ivory/70 text-ink hover:bg-cream/60'
              }`}
            >
              <input
                type="radio"
                name="attendanceStatus"
                value={option.value}
                checked={selected}
                required
                onChange={() => onChange(option.value)}
                className="h-4 w-4 accent-goldDark"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
