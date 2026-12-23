import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { SectionTransition } from '@/components/common/SectionTransition/SectionTransition';
import { CalendarButton } from '@/components/invitation/venue/CalendarButton/CalendarButton';
import { GoogleMapsButton } from '@/components/invitation/venue/GoogleMapsButton/GoogleMapsButton';
import { VenueDetails } from '@/components/invitation/venue/VenueDetails/VenueDetails';
import { WhatsAppButton } from '@/components/invitation/venue/WhatsAppButton/WhatsAppButton';
import { approvedCopy } from '@/config/copy';
import { buildGoogleCalendarUrl } from '@/lib/utils/google-calendar';
import { buildGoogleMapsUrl } from '@/lib/utils/google-maps';
import { buildWhatsAppContactUrl } from '@/lib/utils/whatsapp';
import type { VenueSectionProps } from './VenueSection.types';

export function VenueSection({ settings, revealDate }: VenueSectionProps) {
  const mapsUrl = buildGoogleMapsUrl(settings.googleMapsUrl, settings.venueAddress);
  const whatsappUrl = buildWhatsAppContactUrl(settings.whatsappNumber);
  const calendarUrl = buildGoogleCalendarUrl({
    title: `زفاف ${settings.groomName} و${settings.brideName}`,
    date: revealDate?.weddingDate ?? null,
    time: revealDate?.weddingTime ?? null,
    venue: [settings.venueName, settings.venueAddress].filter(Boolean).join(' - '),
  });

  return (
    <SectionTransition id="venue" className="mx-auto w-full max-w-2xl">
      <OrnamentalFrame>
        <div className="space-y-6">
          <h2 className="text-center font-amiri text-3xl text-goldDark">مكان الفرحة</h2>
          <VenueDetails settings={settings} />
          {(mapsUrl || whatsappUrl || calendarUrl) && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GoogleMapsButton url={mapsUrl} />
              <WhatsAppButton url={whatsappUrl} />
              <CalendarButton url={calendarUrl} />
            </div>
          )}
          {!mapsUrl && !whatsappUrl && !calendarUrl && (
            <p className="text-center font-tajawal text-sm text-muted">
              {approvedCopy.placeholderDetails}
            </p>
          )}
        </div>
      </OrnamentalFrame>
    </SectionTransition>
  );
}
