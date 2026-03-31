import { createClient } from "@supabase/supabase-js";
import { auth } from "@clerk/nextjs/server";

// Server-side Supabase setup designed for Server Actions or Server Components triggers safely.
export const createServerSupabaseClient = async () => {
  const { getToken } = await auth();
  
  // Fetch Supabase JWT template from Clerk
  const clerkToken = await getToken({ template: "supabase" });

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

// Admin Supabase client using Service Role, used ONLY for secure backend syncs (like webhooks)
export const createAdminSupabaseClient = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
};
