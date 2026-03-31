import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";
import { Search, MapPin, Tag, Warehouse, Filter, Gem } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const CROP_CATEGORIES = [
    "Grains", "Vegetables", "Fruits", "Pulses", "Spices", "Oilseeds"
];

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const crop = typeof params.crop === 'string' ? params.crop : "";
  const location = typeof params.location === 'string' ? params.location : "";
  const category = typeof params.category === 'string' ? params.category : "";

  const supabase = await createServerSupabaseClient();
  
  let query = supabase
    .from("crop_listings")
    .select("*, profiles(full_name), listing_images(url)")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (crop) {
    query = query.or(`title.ilike.%${crop}%,crop_type.ilike.%${crop}%,description.ilike.%${crop}%`);
  }
  
  if (location) {
    query = query.ilike("location", `%${location}%`);
  }

  const { data: listings = [] } = await query;

  return (
    <div className="space-y-10 pb-20 pt-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Active Marketplace</h1>
          <p className="text-sm text-gray-500 font-medium">Discover verified agricultural supplies directly from the source thresholds.</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
           <Gem className="h-3.5 w-3.5 text-amber-500" />
           <span>{listings?.length || 0} Batches Available</span>
        </div>
      </div>

      {/* Discovery Filters */}
      <Card className="border-gray-100 shadow-2xl rounded-3xl overflow-hidden border-t-8 border-t-green-700">
        <CardContent className="p-8">
           <form className="grid grid-cols-1 md:grid-cols-12 gap-4">
             <div className="md:col-span-5 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  name="crop" 
                  placeholder="What are you looking for? (e.g. Basmati Rice)" 
                  defaultValue={crop} 
                  className="pl-11 h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl transition-all"
                />
             </div>
             <div className="md:col-span-4 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  name="location" 
                  placeholder="Location (e.g. Punjab)" 
                  defaultValue={location} 
                  className="pl-11 h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl transition-all"
                />
             </div>
             <div className="md:col-span-3">
                <Button type="submit" className="w-full h-14 bg-green-700 hover:bg-green-800 text-sm font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-green-100">
                   Find Supplies
                </Button>
             </div>
           </form>
        </CardContent>
      </Card>

      {listings?.length === 0 ? (
        <div className="space-y-6">
          <div className="h-[30vh] flex flex-col items-center justify-center text-center space-y-4 bg-gray-50/50 rounded-[3rem] border border-dashed border-gray-200">
              <div className="h-16 w-16 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-300">
                 <Search className="h-8 w-8" />
              </div>
              <div>
                 <p className="text-xl font-black text-gray-900 uppercase italic">No active harvests found</p>
                 <p className="text-sm text-gray-500 mt-1 max-w-xs mx-auto font-bold uppercase tracking-tighter">Try broadening your search or check our AI prediction below.</p>
              </div>
          </div>

          <Card className="border-0 bg-green-900 text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group">
             <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-lg">
                   <div className="flex items-center space-x-2 text-green-400 mb-2">
                      <Gem className="h-5 w-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Smart AI Prediction</span>
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tight italic">Upcoming Harvest: Wheat in Punjab</h3>
                   <p className="text-sm text-green-100/70 font-medium leading-relaxed">
                      Market historical data suggests that high-quality Wheat batches will begin arriving in the Marketplace from Punjab and Haryana within the next **7-10 days**. 
                   </p>
                </div>
                <Button className="bg-white text-green-900 hover:bg-green-50 font-black uppercase text-xs tracking-widest px-8 h-14 rounded-2xl shrink-0 shadow-xl">
                   Notify Me on Arrival
                </Button>
             </div>
             <Warehouse className="absolute -right-8 -bottom-8 h-40 w-40 text-white/5 group-hover:scale-110 transition-transform duration-700" />
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {listings?.map((listing: any) => (
            <Link key={listing.id} href={`/buyer/listings/${listing.id}`} className="group block focus:outline-none focus:ring-4 focus:ring-green-100 rounded-[2.5rem]">
              <div className="bg-white border border-gray-100 shadow-sm group-hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] overflow-hidden flex flex-col h-full bg-gradient-to-b from-white to-gray-50/30">
                {/* Visual Thumbnail */}
                <div className="aspect-[4/5] relative overflow-hidden">
                   {listing.listing_images && listing.listing_images.length > 0 ? (
                      <img 
                        src={listing.listing_images[0].url} 
                        alt={listing.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                   ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300">
                         <Warehouse className="h-12 w-12" />
                      </div>
                   )}
                   <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-tighter text-green-800 rounded-full shadow-sm border border-white/50">
                        {listing.crop_type}
                      </span>
                   </div>
                   <div className="absolute bottom-0 inset-x-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/80 transition-all duration-500" />
                   <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-xl font-bold text-white line-clamp-2 leading-tight group-hover:text-green-300 transition-colors">{listing.title}</p>
                      <div className="flex items-center mt-2 text-white/80 space-x-2">
                         <MapPin className="h-3 w-3" />
                         <span className="text-[10px] font-bold uppercase tracking-widest">{listing.location}</span>
                      </div>
                   </div>
                </div>

                <div className="p-7 space-y-6 flex-grow">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                         <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Pricing</p>
                         <p className="text-lg font-black text-gray-900 leading-none italic">₹{listing.expected_price} <sub className="text-[9px] text-gray-400 not-italic uppercase font-bold">/ {listing.unit}</sub></p>
                      </div>
                      <div className="space-y-1 text-right">
                         <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Available</p>
                         <p className="text-lg font-black text-gray-900 leading-none">{listing.quantity} <sub className="text-[9px] text-gray-400 uppercase font-bold">{listing.unit}</sub></p>
                      </div>
                   </div>
                   
                   <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2">
                         <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-black text-green-800 shadow-inner">
                            {listing.profiles?.full_name?.charAt(0) || "F"}
                         </div>
                         <span className="text-[10px] font-bold text-gray-600 line-clamp-1">{listing.profiles?.full_name || "Verified Farmer"}</span>
                      </div>
                      <span className="text-[9px] font-black text-green-700 uppercase tracking-wider bg-green-50 px-2.5 py-1 rounded-lg border border-green-100/50">Verified</span>
                   </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
