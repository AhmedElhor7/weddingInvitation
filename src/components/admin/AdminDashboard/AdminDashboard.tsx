'use client';

import { useState } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage/ErrorMessage';
import { AdminHeader } from '@/components/admin/layout/AdminHeader/AdminHeader';
import { AdminLayout } from '@/components/admin/layout/AdminLayout/AdminLayout';
import { AdminNavigation } from '@/components/admin/layout/AdminNavigation/AdminNavigation';
import { AttendanceManagement } from '@/components/admin/attendance/AttendanceManagement/AttendanceManagement';
import { ExportExcelButton } from '@/components/admin/export/ExportExcelButton/ExportExcelButton';
import { MessageModeration } from '@/components/admin/message-moderation/MessageModeration/MessageModeration';
import { RSVPManagement } from '@/components/admin/rsvp/RSVPManagement/RSVPManagement';
import { WeddingSettingsForm } from '@/components/admin/wedding-settings/WeddingSettingsForm/WeddingSettingsForm';
import { createClient } from '@/lib/supabase/client';
import type { ApprovalStatus } from '@/types/guest-message';
import type { WeddingSettingsFull } from '@/types/wedding';
import type { AdminDashboardProps } from './AdminDashboard.types';

export function AdminDashboard({ email, initialData, initialError = null }: AdminDashboardProps) {
  const [settings, setSettings] = useState<WeddingSettingsFull>(initialData.settings);
  const [rsvps, setRsvps] = useState(initialData.rsvps);
  const [messages, setMessages] = useState(initialData.messages);
  const [error, setError] = useState<string | null>(initialError);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.assign('/admin/login');
  };

  const handleDeleteRSVP = async (id: string) => {
    setError(null);
    const response = await fetch(`/api/admin/rsvps?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      setError('تعذّر حذف السجل.');
      return;
    }
    setRsvps((current) => current.filter((record) => record.id !== id));
    setMessages((current) => current.filter((message) => message.rsvpId !== id));
  };

  const handleStatusChange = async (id: string, approvalStatus: ApprovalStatus) => {
    setError(null);
    const response = await fetch('/api/admin/messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, approvalStatus }),
    });
    if (!response.ok) {
      setError('تعذّر تحديث حالة الرسالة.');
      return;
    }
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, approvalStatus, reviewedAt: new Date().toISOString() } : message,
      ),
    );
  };

  const handleDeleteMessage = async (id: string) => {
    setError(null);
    const response = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      setError('تعذّر حذف الرسالة.');
      return;
    }
    setMessages((current) => current.filter((message) => message.id !== id));
  };

  return (
    <AdminLayout
      header={<AdminHeader email={email} onSignOut={handleSignOut} />}
      navigation={<AdminNavigation activeSection="settings" />}
    >
      {error && <ErrorMessage message={error} />}
      <div id="settings">
        <WeddingSettingsForm settings={settings} onSaved={setSettings} />
      </div>
      <AttendanceManagement rsvps={rsvps} onDeleteRSVP={handleDeleteRSVP} />
      <RSVPManagement rsvps={rsvps} onDeleteRSVP={handleDeleteRSVP} />
      <MessageModeration
        messages={messages}
        onStatusChange={handleStatusChange}
        onDelete={handleDeleteMessage}
      />
      <div className="flex justify-center pt-2">
        <ExportExcelButton />
      </div>
    </AdminLayout>
  );
}
