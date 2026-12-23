import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { SectionTransition } from '@/components/common/SectionTransition/SectionTransition';
import { RSVPForm } from '@/components/invitation/rsvp/RSVPForm/RSVPForm';
import type { RSVPSectionProps } from './RSVPSection.types';

export function RSVPSection({ onSubmitted }: RSVPSectionProps) {
  return (
    <SectionTransition id="rsvp" className="mx-auto w-full max-w-2xl">
      <OrnamentalFrame>
        <div className="space-y-6">
          <h2 className="text-center font-amiri text-3xl text-goldDark">تأكيد الحضور</h2>
          <RSVPForm onSubmitted={onSubmitted} />
        </div>
      </OrnamentalFrame>
    </SectionTransition>
  );
}
