"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

// Generic helper to get profile
async function getProfileByClerkId(supabase: any, clerkId: string) {
  const { data } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", clerkId)
    .maybeSingle();
  return data;
}

export async function onboardFarmerAction(data: {
  fullName: string;
  phone: string;
  farmName: string;
  state: string;
  district: string;
  village?: string;
  farmingType?: string;
  cropsGrown: string[];
}) {
  const user = await currentUser();
  if (!user) throw new Error("User session not found on server triggers.");

  const supabase = await createServerSupabaseClient();

  // Check existing
  let profile = await getProfileByClerkId(supabase, user.id);

  // 1. Upsert Profile
  const { data: newProfile, error: pError } = await supabase
    .from("profiles")
    .upsert({
      id: profile?.id, // Preserve ID if updating settings
      clerk_user_id: user.id,
      email: user.emailAddresses[0].emailAddress,
      full_name: data.fullName,
      phone: data.phone,
      role: "farmer",
    })
    .select()
    .single();

  if (pError) throw pError;

  // 2. Upsert Farmer Profile
  const { error: fError } = await supabase
    .from("farmer_profiles")
    .upsert({
      profile_id: newProfile.id,
      farm_name: data.farmName,
      location_state: data.state,
      location_district: data.district,
      village: data.village,
      farming_type: data.farmingType,
      crops_grown: data.cropsGrown,
    });

  if (fError) throw fError;

  return { success: true, redirect: "/dashboard/farmer" };
}

export async function onboardBuyerAction(data: {
  fullName: string;
  phone: string;
  businessName: string;
  buyerType: "trader" | "retailer" | "corporate" | "individual";
  state: string;
  city: string;
  gstNumber?: string;
}) {
  const user = await currentUser();
  if (!user) throw new Error("User session not found on server trackers.");

  const supabase = await createServerSupabaseClient();

  let profile = await getProfileByClerkId(supabase, user.id);

  // 1. Upsert Profile
  const { data: newProfile, error: pError } = await supabase
    .from("profiles")
    .upsert({
      id: profile?.id,
      clerk_user_id: user.id,
      email: user.emailAddresses[0].emailAddress,
      full_name: data.fullName,
      phone: data.phone,
      role: "buyer",
    })
    .select()
    .single();

  if (pError) throw pError;

  // 2. Upsert Buyer Profile
  const { error: bError } = await supabase
    .from("buyer_profiles")
    .upsert({
      profile_id: newProfile.id,
      business_name: data.businessName,
      buyer_type: data.buyerType,
      city: data.city,
      state: data.state,
      gst_number: data.gstNumber,
    });

  if (bError) throw bError;

  return { success: true, redirect: "/dashboard/buyer" };
}
