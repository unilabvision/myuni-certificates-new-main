import 'server-only';

import { createClient } from '@supabase/supabase-js';

let identityAdminClient: ReturnType<typeof createClient> | null = null;

export function getIdentityAdmin() {
  if (identityAdminClient) return identityAdminClient;

  const identityUrl =
    process.env.NEXT_PUBLIC_SUPABASE_IDENTITY_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const identitySecret =
    process.env.SUPABASE_IDENTITY_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!identityUrl || !identitySecret) {
    throw new Error('Identity database environment variables are missing');
  }

  identityAdminClient = createClient(identityUrl, identitySecret, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return identityAdminClient;
}
