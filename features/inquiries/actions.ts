"use server";

import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { sendListingNotification } from "@/lib/mail";

export async function createInquiryAction(data: {
  listing_id: string;
  message: string;
  offered_price?: number;
  quantity_requested?: number;
}) {
  const { userId } = await auth();
  if (!userId) throw new Error("User session not found on server trackers.");

  const supabase = await createServerSupabaseClient();

  // 1. Resolve Profile
  const { data: profile, error: pError } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", userId)
    .single();

  if (pError || !profile) throw new Error("Profile not found supporting triggers.");

  // 2. Insert Inquiry
  const { error } = await supabase
    .from("inquiries")
    .insert({
      buyer_id: profile.id,
      listing_id: data.listing_id,
      message: data.message,
      offered_price: data.offered_price,
      quantity_requested: data.quantity_requested,
      status: "pending"
    });

  if (error) throw error;

  // 3. Notify listing owner
  const { data: listing } = await supabase
    .from("crop_listings")
    .select("profile_id, title, profiles(full_name, email)")
    .eq("id", data.listing_id)
    .single();

  if (listing && listing.profiles) {
    const farmer = listing.profiles as any;
    
    // Internal Notification
    await supabase.from("notifications").insert({
      profile_id: listing.profile_id,
      title: "New Purchase Inquiry 🌾",
      message: `A buyer is interested in your ${listing.title}. Review offer!`,
      type: "inquiry"
    });

    // Email Notification
    if (farmer.email) {
        await sendListingNotification(farmer.email, farmer.full_name || "Farmer", listing.title);
    }
  }

  revalidatePath("/farmer/inquiries");
  return { success: true, redirect: "/buyer/inquiries" };
}

export async function acceptInquiryAction(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized access.");

  const supabase = await createServerSupabaseClient();
  
  const { error } = await supabase
    .from("inquiries")
    .update({ status: "accepted" })
    .eq("id", id);

  if (error) throw error;

  // Notify Buyer
  const { data: inquiry } = await supabase
    .from("inquiries")
    .select("buyer_id, crop_listings(title)")
    .eq("id", id)
    .single();

  if (inquiry && inquiry.crop_listings) {
    const listingTitle = Array.isArray(inquiry.crop_listings) 
      ? inquiry.crop_listings[0]?.title 
      : (inquiry.crop_listings as any).title;

    await supabase.from("notifications").insert({
      profile_id: inquiry.buyer_id,
      title: "Offer Accepted! ✅",
      message: `The farmer has accepted your inquiry for ${listingTitle}. Discuss logistics now!`,
      type: "trade"
    });
  }

  revalidatePath("/farmer/inquiries");
  return { success: true };
}

export async function rejectInquiryAction(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized access.");

  const supabase = await createServerSupabaseClient();
  
  const { error } = await supabase
    .from("inquiries")
    .update({ status: "rejected" })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/farmer/inquiries");
  return { success: true };
}
export async function counterOfferAction(data: {
  inquiry_id: string;
  offered_price: number;
  quantity: number;
  message?: string;
}) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized access.");

  const supabase = await createServerSupabaseClient();

  // 1. Resolve Farmer Profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", userId)
    .single();

  if (!profile) throw new Error("Profile not found.");

  // 2. Insert into Offers table (History)
  const { error: oError } = await supabase
    .from("offers")
    .insert({
      inquiry_id: data.inquiry_id,
      sender_id: profile.id,
      offered_price: data.offered_price,
      quantity: data.quantity,
      message: data.message,
      status: "pending"
    });

  if (oError) throw oError;

  // 3. Update Inquiry Status
  const { error: iError } = await supabase
    .from("inquiries")
    .update({ 
      status: "responded",
      offered_price: data.offered_price,
      quantity_requested: data.quantity 
    })
    .eq("id", data.inquiry_id);

  if (iError) throw iError;

  // 4. Notify Buyer
  const { data: inquiry } = await supabase
    .from("inquiries")
    .select("buyer_id, crop_listings(title)")
    .eq("id", data.inquiry_id)
    .single();

  if (inquiry && inquiry.crop_listings) {
    const listingTitle = Array.isArray(inquiry.crop_listings) 
      ? inquiry.crop_listings[0]?.title 
      : (inquiry.crop_listings as any).title;

    await supabase.from("notifications").insert({
      profile_id: inquiry.buyer_id,
      title: "Counter Offer Received! 🔄",
      message: `The farmer has countered your inquiry for ${listingTitle} with a new price. Check now!`,
      type: "negotiation"
    });
  }

  revalidatePath("/farmer/inquiries");
  revalidatePath("/buyer/inquiries");
  return { success: true };
}
