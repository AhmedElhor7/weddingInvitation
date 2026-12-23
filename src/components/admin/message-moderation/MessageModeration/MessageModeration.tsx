import { ModerationMessageCard } from '@/components/admin/message-moderation/ModerationMessageCard/ModerationMessageCard';
import type { ApprovalStatus, AdminGuestMessage } from '@/types/guest-message';
import type { MessageModerationProps } from './MessageModeration.types';

const groups: { status: ApprovalStatus; title: string }[] = [
  { status: 'pending', title: 'قيد المراجعة' },
  { status: 'approved', title: 'معتمدة' },
  { status: 'rejected', title: 'مرفوضة' },
];

export function MessageModeration({
  messages,
  onStatusChange,
  onDelete,
}: MessageModerationProps) {
  return (
    <section id="messages" className="space-y-5">
      <h2 className="font-amiri text-3xl text-goldDark">مراجعة رسائل الضيوف</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {groups.map((group) => {
          const items = messages.filter((message) => message.approvalStatus === group.status);
          return (
            <div key={group.status} className="space-y-3 rounded-2xl border border-champagne bg-cream/40 p-4">
              <h3 className="font-tajawal text-base font-medium text-goldDark">{group.title}</h3>
              {items.length === 0 ? (
                <p className="font-tajawal text-xs text-muted">لا توجد رسائل هنا.</p>
              ) : (
                <ul className="space-y-3">
                  {items.map((message: AdminGuestMessage) => (
                    <ModerationMessageCard
                      key={message.id}
                      message={message}
                      onStatusChange={onStatusChange}
                      onDelete={onDelete}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
