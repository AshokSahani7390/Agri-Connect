import React from "react";
import Link from "next/link";
import { Plus, Table } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function ListingsPage() {
  const supabase = await createServerSupabaseClient();

  // 1. Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .single();

  // 2. Fetch listings with images
  const { data: listings = [] } = await supabase
    .from("crop_listings")
    .select("*, listing_images(url)")
    .eq("profile_id", profile?.id || "")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Listings</h1>
          <p className="text-xs text-gray-500">Manage your active and sold supplies grid.</p>
        </div>
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link href="/farmer/listings/new">
            <Plus className="h-4 w-4 mr-1.5" />
            Create Listing
          </Link>
        </Button>
      </div>

      {listings?.length === 0 ? (
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="h-48 flex flex-col items-center justify-center space-y-3">
             <div className="h-12 w-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
               <Table className="h-6 w-6" />
             </div>
             <p className="text-sm font-bold text-gray-900">No Listings Uploaded</p>
             <p className="text-xs text-gray-400">Click create listing to publish your first batch triggers.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings?.map((listing: any) => (
            <Card key={listing.id} className="border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-300 rounded-2xl">
               {/* Listing Image Preview */}
               <div className="aspect-video w-full bg-gray-50 overflow-hidden relative">
                 {listing.listing_images && listing.listing_images.length > 0 ? (
                   <img 
                    src={listing.listing_images[0].url} 
                    alt={listing.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                   />
                 ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                     <Table className="h-8 w-8 mb-1" />
                     <span className="text-[10px] font-bold uppercase tracking-widest">No Visual</span>
                   </div>
                 )}
                 <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 backdrop-blur-sm text-green-800 rounded-md text-[10px] font-bold uppercase shadow-sm border border-green-100/50">
                    {listing.status}
                 </div>
               </div>

               <CardHeader className="p-5 pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base font-bold text-gray-900 line-clamp-1">{listing.title}</CardTitle>
                  </div>
               </CardHeader>
               <CardContent className="p-5 pt-0 space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-medium">
                    <div className="flex flex-col">
                      <span className="text-gray-400 uppercase tracking-tighter">Price</span>
                      <span className="font-bold text-green-700">₹{listing.expected_price} / {listing.unit}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-400 uppercase tracking-tighter">Volume</span>
                      <span className="font-bold text-gray-900">{listing.quantity} {listing.unit}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center space-x-2">
                     <Button variant="outline" size="sm" className="flex-1 text-[10px] font-bold uppercase tracking-wide h-8 border-gray-100 hover:bg-gray-50 rounded-lg">
                        Edit Listing
                     </Button>
                     <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-wide h-8 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg px-2">
                        Delete
                     </Button>
                  </div>
               </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
