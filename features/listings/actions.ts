"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function createListingAction(data: {
  title: string;
  crop_type: string;
  variety?: string;
  quantity: number;
  unit: string;
  expected_price: number;
  min_order_quantity?: number;
  location: string;
  description?: string;
  images?: string[]; // Optional array of image URLs
}): Promise<{ success: boolean; redirect: string; error?: string }> {
  const { userId } = await auth();
  if (!userId) throw new Error("User session not found on server trackers.");

  const supabase = await createServerSupabaseClient();

  // Get profile and subscription
  const { data: profile, error: pError } = await supabase
    .from("profiles")
    .select("id, subscriptions(plan_type)")
    .eq("clerk_user_id", userId)
    .single();

  if (pError || !profile) throw new Error("Profile not found supporting triggers.");

  const planType = (profile.subscriptions as any)?.plan_type || "free";

  // Enforce SaaS listing limits
  if (planType === "free") {
    const { count } = await supabase
      .from("crop_listings")
      .select("*", { count: "exact", head: true })
      .eq("profile_id", profile.id)
      .eq("status", "active");

    if (count !== null && count >= 3) {
      return { 
        success: false, 
        error: "Listing limit reached. Free accounts are capped at 3 active harvests. Upgrade to Pro for unlimited list visibility!",
        redirect: ""
      };
    }
  }

  const { data: listing, error } = await supabase
    .from("crop_listings")
    .insert({
      profile_id: profile.id,
      title: data.title,
      crop_type: data.crop_type,
      variety: data.variety,
      quantity: data.quantity,
      unit: data.unit,
      expected_price: data.expected_price,
      min_order_quantity: data.min_order_quantity || 1,
      location: data.location,
      description: data.description,
      status: "active"
    })
    .select()
    .single();

  if (error) throw error;

  // Insert images if provided
  if (data.images && data.images.length > 0) {
    const imagesToInsert = data.images.map((url) => ({
      listing_id: listing.id,
      url: url,
    }));
    await supabase.from("listing_images").insert(imagesToInsert);
  }

  return { success: true, redirect: "/farmer/listings" };
}
