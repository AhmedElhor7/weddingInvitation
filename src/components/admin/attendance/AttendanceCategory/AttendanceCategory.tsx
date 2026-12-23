import { AttendanceCount } from '@/components/admin/attendance/AttendanceCount/AttendanceCount';
import { AttendanceRecord } from '@/components/admin/attendance/AttendanceRecord/AttendanceRecord';
import type { AttendanceCategoryProps } from './AttendanceCategory.types';

export function AttendanceCategory({
  title,
  records,
  onDelete,
}: AttendanceCategoryProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-champagne bg-cream/40 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-amiri text-2xl text-goldDark">{title}</h3>
        <AttendanceCount count={records.length} />
      </div>
      {records.length === 0 ? (
        <p className="py-4 font-tajawal text-sm text-muted">لا توجد ردود في هذه الفئة بعد.</p>
      ) : (
        <ul className="space-y-2">
          {records.map((record) => (
            <AttendanceRecord key={record.id} record={record} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}
