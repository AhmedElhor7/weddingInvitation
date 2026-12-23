'use client';

import { useState } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage/ErrorMessage';
import { AttendanceOptions } from '@/components/invitation/rsvp/AttendanceOptions/AttendanceOptions';
import { GuestMessageField } from '@/components/invitation/rsvp/GuestMessageField/GuestMessageField';
import { GuestNameField } from '@/components/invitation/rsvp/GuestNameField/GuestNameField';
import { RSVPConfirmation } from '@/components/invitation/rsvp/RSVPConfirmation/RSVPConfirmation';
import { RSVPSubmitButton } from '@/components/invitation/rsvp/RSVPSubmitButton/RSVPSubmitButton';
import { validateRSVPInput } from '@/lib/validation/rsvp.schema';
import type { AttendanceStatus } from '@/types/rsvp';
import type { RSVPFormProps } from './RSVPForm.types';

export function RSVPForm({ onSubmitted }: RSVPFormProps) {
  const [guestName, setGuestName] = useState('');
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus | ''>('');
  const [messageText, setMessageText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const validation = validateRSVPInput({ guestName, attendanceStatus, messageText });
    if (!validation.success || !validation.data) {
      setError(validation.error ?? 'يرجى مراجعة البيانات.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? 'تعذّر تسجيل الردّ. يرجى المحاولة مرة أخرى.');
      }

      setIsSuccess(true);
      setGuestName('');
      setAttendanceStatus('');
      setMessageText('');
      onSubmitted?.();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'تعذّر تسجيل الردّ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {isSuccess && <RSVPConfirmation />}
      <GuestNameField value={guestName} onChange={setGuestName} />
      <AttendanceOptions value={attendanceStatus} onChange={setAttendanceStatus} />
      <GuestMessageField value={messageText} onChange={setMessageText} />
      {error && <ErrorMessage message={error} />}
      <div className="flex justify-center pt-1">
        <RSVPSubmitButton isSubmitting={isSubmitting} />
      </div>
    </form>
  );
}
