import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import type { AdminHeaderProps } from './AdminHeader.types';

export function AdminHeader({ email, onSignOut }: AdminHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-champagne bg-ivory/90 px-5 py-4 shadow-frame">
      <div>
        <h1 className="font-amiri text-2xl text-goldDark sm:text-3xl">لوحة إدارة الدعوة</h1>
        <p className="mt-1 font-tajawal text-xs text-muted" dir="ltr">
          {email}
        </p>
      </div>
      <GoldButton variant="outline" size="sm" onClick={onSignOut}>
        تسجيل الخروج
      </GoldButton>
    </header>
  );
}
