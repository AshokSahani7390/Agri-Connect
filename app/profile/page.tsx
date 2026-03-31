import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function ProfileRouter() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const supabase = await createServerSupabaseClient();
  
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("clerk_user_id", userId)
    .single();

  if (profile?.role === "farmer") {
    redirect("/farmer/profile");
  } else if (profile?.role === "buyer") {
    redirect("/buyer/settings"); // Or create a /buyer/profile if exists
  } else {
    // If onboarding not finished
    redirect("/onboarding");
  }
}
