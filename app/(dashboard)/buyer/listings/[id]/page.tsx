import React from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Tag, Warehouse, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";

interface ListingDetailsPageProps {
  params: Promise<{ id: string }>
}

export default async function ListingDetailsPage({ params }: ListingDetailsPageProps) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  const { data: listing } = await supabase
    .from("crop_listings")
    .select("*, profiles(full_name), listing_images(url)")
    .eq("id", id)
    .single();

  if (!listing) return notFound();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20 px-4 pt-10">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" asChild className="hover:bg-green-50 text-green-700 font-bold">
          <Link href="/buyer/search">
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Back to Marketplace
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Main Visuals Gallery Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {listing.listing_images && listing.listing_images.length > 0 ? (
               listing.listing_images.slice(0, 4).map((img: any, idx: number) => (
                 <div key={idx} className={`rounded-3xl overflow-hidden shadow-xl border border-gray-100 ${idx === 0 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-square'}`}>
                    <img src={img.url} alt={listing.title} className="w-full h-full object-cover" />
                 </div>
               ))
             ) : (
               <div className="md:col-span-2 aspect-[21/9] bg-white border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center justify-center text-gray-300">
                  <ImageIcon className="h-10 w-10 mb-2" />
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">No Image Preview Available</span>
               </div>
             )}
          </div>

          <Card className="border-gray-100 shadow-sm relative overflow-hidden rounded-3xl">
            <CardHeader className="p-8 pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl font-black text-gray-900 tracking-tight">{listing.title}</CardTitle>
                  <div className="flex items-center mt-2 space-x-2">
                     <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-800">
                        {listing.profiles?.full_name?.charAt(0) || "F"}
                     </div>
                     <p className="text-sm font-semibold text-gray-600">Listed by {listing.profiles?.full_name || "Verified Farmer"}</p>
                  </div>
                </div>
                <span className="px-4 py-1.5 bg-green-50 text-green-800 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm border border-green-100">{listing.status}</span>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-gray-50">
                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center">
                     <Tag className="h-3 w-3 mr-1" /> Category
                   </p>
                   <p className="text-base font-bold text-gray-900">{listing.crop_type}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center">
                     <Warehouse className="h-3 w-3 mr-1" /> Stock Volume
                   </p>
                   <p className="text-base font-bold text-gray-900">{listing.quantity} {listing.unit}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center">
                     <MapPin className="h-3 w-3 mr-1" /> Dispatch From
                   </p>
                   <p className="text-base font-bold text-gray-900">{listing.location}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">Batch Specification</h3>
                <p className="text-sm text-gray-600 leading-relaxed bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                   {listing.description || "The farmer has not provided additional harvested batch specifics yet thresholds."}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <Card className="border-gray-100 shadow-2xl rounded-3xl overflow-hidden border-t-8 border-t-green-700">
              <CardHeader className="p-8 pb-4">
                 <CardTitle className="text-sm font-bold uppercase tracking-widest text-gray-500">Procurement Price</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                 <div>
                   <p className="text-4xl font-black text-gray-900">₹{listing.expected_price} <sub className="text-xs text-gray-500 font-medium">/ {listing.unit}</sub></p>
                   <p className="text-[10px] text-green-700 font-bold mt-1 uppercase tracking-tighter italic">* Negotiable for bulk volumes triggers.</p>
                 </div>

                 <div className="pt-6 border-t border-gray-100">
                   <InquiryForm listingId={listing.id} />
                 </div>
              </CardContent>
            </Card>

            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100/50 flex space-x-4 items-start">
               <div className="h-10 w-10 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-700-shrink-0">
                  🎗️
               </div>
               <div>
                  <p className="text-xs font-bold text-amber-900 uppercase tracking-wide">Secure Transaction</p>
                  <p className="text-[10px] text-amber-700 leading-normal mt-0.5">Your inquiry is protected by AgriConnect trade protocols ensuring verified payment handshakes flawless.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
