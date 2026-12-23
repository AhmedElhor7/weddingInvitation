'use client';

import { useState } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage/ErrorMessage';
import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { ContactSettingsFields } from '@/components/admin/wedding-settings/ContactSettingsFields/ContactSettingsFields';
import { CoupleSettingsFields } from '@/components/admin/wedding-settings/CoupleSettingsFields/CoupleSettingsFields';
import { InvitationTextFields } from '@/components/admin/wedding-settings/InvitationTextFields/InvitationTextFields';
import { VenueSettingsFields } from '@/components/admin/wedding-settings/VenueSettingsFields/VenueSettingsFields';
import { WeddingDateField } from '@/components/admin/wedding-settings/WeddingDateField/WeddingDateField';
import type { SettingsFieldHandler } from '@/types/admin';
import type { WeddingSettingsFull, WeddingSettingsUpdateInput } from '@/types/wedding';
import type { WeddingSettingsFormProps } from './WeddingSettingsForm.types';

function toInput(settings: WeddingSettingsFull): WeddingSettingsUpdateInput {
  return {
    groomName: settings.groomName,
    brideName: settings.brideName,
    weddingDate: settings.weddingDate,
    weddingTime: settings.weddingTime,
    displayTimeLabel: settings.displayTimeLabel,
    venueName: settings.venueName,
    venueAddress: settings.venueAddress,
    googleMapsUrl: settings.googleMapsUrl,
    contactPhone: settings.contactPhone,
    whatsappNumber: settings.whatsappNumber,
    invitationContent: settings.invitationContent,
    closingContent: settings.closingContent,
    chatbotPublicInfo: settings.chatbotPublicInfo,
  };
}

export function WeddingSettingsForm({ settings, onSaved }: WeddingSettingsFormProps) {
  const [form, setForm] = useState<WeddingSettingsUpdateInput>(() => toInput(settings));
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange: SettingsFieldHandler = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFeedback(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setError(null);
    setFeedback(null);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { settings?: WeddingSettingsFull; error?: string };
      if (!response.ok || !payload.settings) {
        throw new Error(payload.error ?? 'تعذّر حفظ الإعدادات.');
      }
      onSaved(payload.settings);
      setFeedback('تم حفظ الإعدادات بنجاح.');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'تعذّر حفظ الإعدادات.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <OrnamentalFrame>
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="font-amiri text-2xl text-goldDark">إعدادات الزفاف</h2>
        <CoupleSettingsFields
          groomName={form.groomName}
          brideName={form.brideName}
          displayTimeLabel={form.displayTimeLabel}
          onChange={handleChange}
        />
        <WeddingDateField
          weddingDate={form.weddingDate}
          weddingTime={form.weddingTime}
          onChange={handleChange}
        />
        <VenueSettingsFields
          venueName={form.venueName}
          venueAddress={form.venueAddress}
          googleMapsUrl={form.googleMapsUrl}
          onChange={handleChange}
        />
        <ContactSettingsFields
          contactPhone={form.contactPhone}
          whatsappNumber={form.whatsappNumber}
          onChange={handleChange}
        />
        <InvitationTextFields
          invitationContent={form.invitationContent}
          closingContent={form.closingContent}
          chatbotPublicInfo={form.chatbotPublicInfo}
          onChange={handleChange}
        />
        {error && <ErrorMessage message={error} />}
        {feedback && (
          <p role="status" className="font-tajawal text-sm text-olive">
            {feedback}
          </p>
        )}
        <GoldButton type="submit" disabled={isSaving}>
          {isSaving ? 'جارٍ الحفظ...' : 'حفظ الإعدادات'}
        </GoldButton>
      </form>
    </OrnamentalFrame>
  );
}
