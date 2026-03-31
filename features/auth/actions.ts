"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function onboardingAction(formData: FormData) {
  const { userId } = await auth();
  const user = await currentUser();
  
  if (!userId || !user) throw new Error("Unauthorized identity request thresholds.");

  const role = formData.get("role") as "farmer" | "buyer";
  const fullName = formData.get("full_name") as string;
  const location = formData.get("location") as string;
  
  const supabase = await createServerSupabaseClient();

  // 1. Create or Update Base Profile
  const { data: profile, error: pError } = await supabase
    .from("profiles")
    .upsert({
      clerk_user_id: userId,
      email: user.emailAddresses[0].emailAddress,
      full_name: fullName,
      role: role,
      avatar_url: user.imageUrl,
    })
    .select("id")
    .single();

  if (pError || !profile) {
    console.error("Profile creation error:", pError);
    return { success: false, error: "Failed to initialize secure identity pipeline." };
  }

  // 2. Create Role-Specific Profile
  if (role === "farmer") {
    const farmSize = formData.get("farm_size") as string;
    const { error: fError } = await supabase
      .from("farmer_profiles")
      .insert({
        profile_id: profile.id,
        farm_name: `${fullName}'s Farm`,
        location_district: location,
        land_size: farmSize,
      });
    if (fError) console.error("Farmer profile error:", fError);
  } else {
    const company = formData.get("company") as string;
    const { error: bError } = await supabase
      .from("buyer_profiles")
      .insert({
        profile_id: profile.id,
        business_name: company,
        city: location,
      });
    if (bError) console.error("Buyer profile error:", bError);
  }

  // 3. Initialize Free Subscription
  await supabase.from("subscriptions").insert({
    profile_id: profile.id,
    plan_type: "free",
    status: "active"
  });

  // 4. Send Welcome Notification
  await supabase.from("notifications").insert({
    profile_id: profile.id,
    title: "Welcome to AgriConnect! 🚜",
    message: "Your professional trade identity has been configured. Start listing or browsing harvests now!",
    type: "system"
  });

  revalidatePath("/");
  return { success: true };
}
