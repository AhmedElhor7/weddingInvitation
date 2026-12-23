import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { AUTHORIZED_ADMIN_EMAIL } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const { data } = await supabase.auth.getUser();
      if (data.user?.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL) {
        return NextResponse.redirect(new URL('/admin', url.origin));
      }
      await supabase.auth.signOut();
      return NextResponse.redirect(new URL('/admin/login?error=unauthorized', url.origin));
    }
  }

  return NextResponse.redirect(new URL('/admin/login?error=auth', url.origin));
}
