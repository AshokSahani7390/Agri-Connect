import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function BuyerInquiriesPage() {
  const supabase = await createServerSupabaseClient();

  // 1. Fetch buyers profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .single();

  // 2. Fetch inquiries sent BY ME
  const { data: inquiries = [] } = await supabase
    .from("inquiries")
    .select(`
      id, message, status, offered_price, quantity_requested, created_at,
      crop_listings(title)
    `)
    .eq("buyer_id", profile?.id || "")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sent Inquiries</h1>
        <p className="text-xs text-gray-500">Track negotiation counter triggers demands speeds layout buffers.</p>
      </div>

      {inquiries?.length === 0 ? (
        <Card className="border-gray-100 shadow-sm h-48 flex items-center justify-center">
          <p className="text-sm text-gray-400">You haven't sent any inquiries yet setup.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {inquiries?.map((inquiry: any) => (
            <Card key={inquiry.id} className="border-gray-100 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-900">{inquiry.crop_listings?.title}</p>
                  <p className="text-xs text-gray-400 italic mt-1">"{inquiry.message}"</p>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Offer Price</p>
                    <p className="text-sm font-extrabold text-gray-900">₹{inquiry.offered_price || "--"}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                     inquiry.status === "pending" ? "bg-amber-50 text-amber-800" :
                     inquiry.status === "accepted" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                  }`}>
                     {inquiry.status}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
