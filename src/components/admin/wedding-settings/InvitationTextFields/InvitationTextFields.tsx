import type { InvitationTextFieldsProps } from './InvitationTextFields.types';

const textareaClass =
  'w-full resize-y rounded-xl border border-champagne bg-ivory px-4 py-3 font-tajawal text-sm leading-relaxed text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20';

export function InvitationTextFields({
  invitationContent,
  closingContent,
  chatbotPublicInfo,
  onChange,
}: InvitationTextFieldsProps) {
  return (
    <div className="space-y-4">
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">نص الدعوة</span>
        <textarea
          rows={4}
          value={invitationContent}
          onChange={(event) => onChange('invitationContent', event.target.value)}
          className={textareaClass}
        />
      </label>
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">رسالة الختام</span>
        <textarea
          rows={3}
          value={closingContent}
          onChange={(event) => onChange('closingContent', event.target.value)}
          className={textareaClass}
        />
      </label>
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">
          المعلومات العامة للمساعد الذكي
        </span>
        <textarea
          rows={3}
          value={chatbotPublicInfo ?? ''}
          onChange={(event) => onChange('chatbotPublicInfo', event.target.value)}
          placeholder="ملاحظات عامة تُقدَّم للمساعد الذكي عن الدعوة فقط (بدون بيانات الضيوف)"
          className={textareaClass}
        />
      </label>
    </div>
  );
}
