'use client';

import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { createClient } from '@/lib/supabase/client';
import type { GoogleLoginButtonProps } from './GoogleLoginButton.types';

export function GoogleLoginButton({ onError }: GoogleLoginButtonProps) {
  const handleLogin = async () => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) onError('تعذّر بدء تسجيل الدخول عبر Google.');
    } catch {
      onError('تعذّر بدء تسجيل الدخول عبر Google.');
    }
  };

  return (
    <GoldButton onClick={handleLogin} className="w-full">
      تسجيل الدخول عبر Google
    </GoldButton>
  );
}
