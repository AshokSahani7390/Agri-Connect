"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getFarmerDashboardStats() {
  const { userId } = await auth();
  if (!userId) throw new Error("User session not found on server trackers.");

  const supabase = await createServerSupabaseClient();

  // 1. Get profile Id
  const { data: profile, error: pError } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", userId)
    .single();

  if (pError || !profile) return { listingsCount: 0, activeInquiries: 0, totalInquiries: 0, success: false };

  // 2. Fetch Total Listings Count
  const { count: listingsCount } = await supabase
    .from("crop_listings")
    .select("*", { count: "exact", head: true })
    .eq("profile_id", profile.id);

  // 3. Fetch Active Inquiries Count
  const { count: inquiriesCount } = await supabase
    .from("inquiries")
    .select("*, crop_listings!inner(profile_id)", { count: "exact", head: true })
    .eq("crop_listings.profile_id", profile.id)
    .eq("status", "pending");

  // 4. Fetch Total Inquiries (to calculate response rate or similar)
  const { count: totalInquiries } = await supabase
    .from("inquiries")
    .select("*, crop_listings!inner(profile_id)", { count: "exact", head: true })
    .eq("crop_listings.profile_id", profile.id);

  return {
    listingsCount: listingsCount || 0,
    activeInquiries: inquiriesCount || 0,
    totalInquiries: totalInquiries || 0,
    success: true
  };
}

export async function getRecentInquiries() {
    const { userId } = await auth();
    if (!userId) throw new Error("User session not found on server trackers.");

    const supabase = await createServerSupabaseClient();

    // 1. Get profile Id
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("clerk_user_id", userId)
      .single();

    if (!profile) return [];

    const { data: inquiries = [] } = await supabase
      .from("inquiries")
      .select(`
        id, message, status, offered_price, created_at,
        crop_listings!inner(title, profile_id),
        profiles!inquiries_buyer_id_fkey(full_name)
      `)
      .eq("crop_listings.profile_id", profile.id)
      .order("created_at", { ascending: false })
      .limit(3);

    return inquiries;
}
export async function getFarmerSubscription() {
  const { userId } = await auth();
  if (!userId) return null;

  const supabase = await createServerSupabaseClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role, is_verified, email, phone")
    .eq("clerk_user_id", userId)
    .single();

  if (!profile) return null;

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("plan_type, status, current_period_end")
    .eq("profile_id", profile.id)
    .single();

  const { count: activeListings } = await supabase
    .from("crop_listings")
    .select("*", { count: "exact" })
    .eq("profile_id", profile.id)
    .eq("status", "active");

  return {
    profile,
    subscription: subscription || { plan_type: "free", status: "active" },
    activeListings: activeListings || 0
  };
}
