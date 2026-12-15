// Daliya Google-only login (owner, 2026-12-15) via Supabase Auth.
//
// The browser only ever sees the public project URL and the anon /
// publishable key (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) — set in
// Vercel env and in a local .env.local (gitignored). The Google client
// secret lives only inside Supabase's Google provider settings, never
// in this repo. Until those two env vars are set the client is null
// and the login modal honestly says Google login is being set up
// instead of pretending to work.
import { createClient, type SupabaseClient, type User as SupabaseUser } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const googleLoginConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = googleLoginConfigured
  ? createClient(url!, anonKey!, {
      auth: {
        flowType: "pkce",
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface GoogleProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export function profileFromSupabaseUser(user: SupabaseUser): GoogleProfile {
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    name:
      (typeof meta.full_name === "string" && meta.full_name) ||
      (typeof meta.name === "string" && meta.name) ||
      user.email?.split("@")[0] ||
      "Daliya customer",
    email: user.email ?? "",
    avatarUrl:
      (typeof meta.avatar_url === "string" && meta.avatar_url) ||
      (typeof meta.picture === "string" && meta.picture) ||
      "",
  };
}

export async function signInWithGoogle(): Promise<void> {
  if (!supabase) throw new Error("Google login is being set up. Please try again soon.");
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin,
      queryParams: { prompt: "select_account" },
    },
  });
  if (error) throw error;
}

export async function signOutGoogle(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function getAccessToken(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}
