import { RSVPRecordRow } from '@/components/admin/rsvp/RSVPRecordRow/RSVPRecordRow';
import type { RSVPManagementProps } from './RSVPManagement.types';

export function RSVPManagement({ rsvps, onDeleteRSVP }: RSVPManagementProps) {
  return (
    <section id="rsvps" className="space-y-4">
      <h2 className="font-amiri text-3xl text-goldDark">سجلات الردود</h2>
      {rsvps.length === 0 ? (
        <p className="rounded-2xl border border-champagne bg-cream/40 p-6 font-tajawal text-sm text-muted">
          لم تُسجَّل أي ردود بعد.
        </p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {rsvps.map((record) => (
            <RSVPRecordRow key={record.id} record={record} onDelete={onDeleteRSVP} />
          ))}
        </ul>
      )}
    </section>
  );
}
