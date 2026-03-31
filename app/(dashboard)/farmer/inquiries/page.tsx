import React from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { FarmerInquiryList } from "@/components/dashboard/FarmerInquiryList";
import { Search, Gem, PackageOpen } from "lucide-react";
import { auth } from "@clerk/nextjs/server";

export default async function FarmerInquiriesPage() {
  const { userId } = await auth();
  const supabase = await createServerSupabaseClient();

  // 1. Fetch profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", userId)
    .single();

  // 2. Fetch inquiries received ON MY LISTINGS
  const { data: rawInquiries } = await supabase
    .from("inquiries")
    .select(`
      id, message, status, offered_price, quantity_requested, created_at,
      crop_listings!inner(title, profile_id),
      profiles!inquiries_buyer_id_fkey(full_name, email)
    `)
    .eq("crop_listings.profile_id", profile?.id || "")
    .order("created_at", { ascending: false });

  const inquiries = (rawInquiries || []) as any[];

  return (
    <div className="space-y-10 pb-20 pt-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Purchase Inquiries</h1>
          <p className="text-sm text-gray-500 font-medium">Coordinate with global buyers and finalize secure procurement agreements.</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
           <PackageOpen className="h-3.5 w-3.5 text-green-700" />
           <span>{inquiries?.length || 0} Open Requests</span>
        </div>
      </div>

      <div className="space-y-6">
          <FarmerInquiryList inquiries={inquiries} />
      </div>
    </div>
  );
}
