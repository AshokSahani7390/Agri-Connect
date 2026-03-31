import { createClient } from "@supabase/supabase-js";

// Client-side Supabase setup designed to consume Clerk auth token for RLS safe framing.
export const createClerkSupabaseClient = (clerkToken?: string) => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: {
        headers: clerkToken ? { Authorization: `Bearer ${clerkToken}` } : {},
      },
    }
  );
};
