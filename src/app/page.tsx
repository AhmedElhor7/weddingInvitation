import { InvitationExperience } from '@/components/invitation/InvitationExperience/InvitationExperience';
import { getPublicWeddingSettings } from '@/lib/services/wedding-settings.service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const settings = await getPublicWeddingSettings();
  return <InvitationExperience settings={settings} />;
}
