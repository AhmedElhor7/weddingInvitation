import 'server-only';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { createClient } from './server';

export const AUTHORIZED_ADMIN_EMAIL = 'ahmedelhor446@gmail.com';

export async function getAuthenticatedAdminUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  if (data.user.email?.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL) return null;
  return data.user;
}

export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Server-side Supabase credentials are not configured.');
  }

  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function requireAdmin() {
  const user = await getAuthenticatedAdminUser();
  if (!user) return null;
  return createAdminClient();
}
