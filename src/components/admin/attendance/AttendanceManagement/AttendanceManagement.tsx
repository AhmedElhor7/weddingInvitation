import { AttendanceCategory } from '@/components/admin/attendance/AttendanceCategory/AttendanceCategory';
import { approvedCopy } from '@/config/copy';
import type { AttendanceManagementProps } from './AttendanceManagement.types';

export function AttendanceManagement({ rsvps, onDeleteRSVP }: AttendanceManagementProps) {
  const attending = rsvps.filter((record) => record.attendanceStatus === 'yes');
  const notAttending = rsvps.filter((record) => record.attendanceStatus === 'no');

  return (
    <section id="attendance" className="space-y-5">
      <h2 className="font-amiri text-3xl text-goldDark">إدارة الحضور</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        <AttendanceCategory
          title={approvedCopy.attendanceCategoryYes}
          records={attending}
          onDelete={onDeleteRSVP}
        />
        <AttendanceCategory
          title={approvedCopy.attendanceCategoryNo}
          records={notAttending}
          onDelete={onDeleteRSVP}
        />
      </div>
    </section>
  );
}
