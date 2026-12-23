'use client';

import { useState } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage/ErrorMessage';
import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { GoogleLoginButton } from '@/components/admin/authentication/GoogleLoginButton/GoogleLoginButton';
import type { AdminLoginProps } from './AdminLogin.types';

export function AdminLogin({ initialError = null }: AdminLoginProps) {
  const [error, setError] = useState<string | null>(
    initialError === 'unauthorized'
      ? 'هذا الحساب غير مصرّح له بالدخول إلى لوحة الإدارة.'
      : initialError === 'auth'
        ? 'تعذّر إتمام تسجيل الدخول. يرجى المحاولة مرة أخرى.'
        : null,
  );

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-ivory to-cream px-4 py-10">
      <OrnamentalFrame className="w-full max-w-md">
        <div className="space-y-6 text-center">
          <h1 className="font-amiri text-3xl text-goldDark">دخول الإدارة</h1>
          <p className="font-tajawal text-sm leading-relaxed text-olive">
            تسجيل الدخول متاح لحساب الإدارة المعتمد فقط عبر Google.
          </p>
          <GoogleLoginButton onError={setError} />
          {error && <ErrorMessage message={error} />}
        </div>
      </OrnamentalFrame>
    </div>
  );
}
