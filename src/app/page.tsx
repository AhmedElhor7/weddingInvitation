import { InvitationExperience } from '@/components/invitation/InvitationExperience/InvitationExperience';
import { isAfterWeddingDay } from '@/lib/date/wedding-date';
import {
  getPublicWeddingSettings,
  getRevealedWeddingDate,
} from '@/lib/services/wedding-settings.service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, revealDate] = await Promise.all([
    getPublicWeddingSettings(),
    getRevealedWeddingDate().catch(() => null),
  ]);

  return (
    <InvitationExperience
      settings={settings}
      closingEligible={isAfterWeddingDay(revealDate?.weddingDate ?? null)}
    />
  );
}
