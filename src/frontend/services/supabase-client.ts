import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

export function getBrowserSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  if (!cachedClient) {
    cachedClient = createClient(url, anonKey);
  }
  return cachedClient;
}

export async function ensureAnonymousSession(): Promise<{
  client: SupabaseClient;
  userId: string;
  accessToken: string;
} | null> {
  const client = getBrowserSupabase();
  if (!client) return null;

  const { data: sessionData } = await client.auth.getSession();
  if (sessionData.session) {
    return {
      client,
      userId: sessionData.session.user.id,
      accessToken: sessionData.session.access_token,
    };
  }

  const { data: anonData, error } = await client.auth.signInAnonymously();
  if (error || !anonData.session || !anonData.user) return null;

  return {
    client,
    userId: anonData.user.id,
    accessToken: anonData.session.access_token,
  };
}
