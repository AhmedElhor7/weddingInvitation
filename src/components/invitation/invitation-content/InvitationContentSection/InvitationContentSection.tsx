import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { SectionTransition } from '@/components/common/SectionTransition/SectionTransition';
import { approvedCopy } from '@/config/copy';
import { CoupleNames } from '@/components/invitation/invitation-content/CoupleNames/CoupleNames';
import { InvitationHeading } from '@/components/invitation/invitation-content/InvitationHeading/InvitationHeading';
import { InvitationMessage } from '@/components/invitation/invitation-content/InvitationMessage/InvitationMessage';
import { QuranicVerse } from '@/components/invitation/invitation-content/QuranicVerse/QuranicVerse';
import { WeddingTimeLabel } from '@/components/invitation/invitation-content/WeddingTimeLabel/WeddingTimeLabel';
import type { InvitationContentSectionProps } from './InvitationContentSection.types';

export function InvitationContentSection({ settings }: InvitationContentSectionProps) {
  return (
    <SectionTransition id="invitation" className="mx-auto w-full max-w-3xl">
      <OrnamentalFrame>
        <div className="space-y-9">
          <InvitationHeading />
          <QuranicVerse />
          <CoupleNames groomName={settings.groomName} brideName={settings.brideName} />
          <InvitationMessage message={settings.invitationContent} />
          <WeddingTimeLabel
            label={settings.displayTimeLabel}
            detailsPlaceholder={approvedCopy.placeholderDetails}
            closingWish={approvedCopy.closingWish}
          />
        </div>
      </OrnamentalFrame>
    </SectionTransition>
  );
}
