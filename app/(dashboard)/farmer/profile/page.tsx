import React from "react";
import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { MapPin, Info, Sprout, TrendingUp, Calendar, Plus, History } from "lucide-react";
import { updateFarmerProfile, addCropHistory } from "@/features/farmers/profile-actions";
import { redirect } from "next/navigation";

export default async function FarmerProfilePage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const supabase = await createServerSupabaseClient();
  
  // 1. Fetch main profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, email, role")
    .eq("clerk_user_id", userId)
    .single();

  if (!profile || profile.role !== 'farmer') {
      redirect("/buyer");
  }

  // 2. Fetch/Create farmer profile details
  const { data: farmerProfile } = await supabase
    .from("farmer_profiles")
    .select("*")
    .eq("profile_id", profile.id)
    .single();

  // 3. Fetch crop history (Assume table exists or gracefully handle)
  const { data: history = [] } = await supabase
    .from("crop_history")
    .select("*")
    .eq("profile_id", profile.id)
    .order("year", { ascending: false });

  return (
    <div className="space-y-10 pb-20 pt-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 uppercase">
            Smart <span className="text-green-700">Farmer Profile</span>
          </h1>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">
            Professional Agri-Identity, Land Assets & Operational History tracking.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile & Land Details */}
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-gray-100 shadow-2xl shadow-gray-100/50 rounded-3xl overflow-hidden ring-1 ring-gray-100">
                <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-8 pt-8 px-8">
                    <div className="flex items-center space-x-6">
                        <div className="h-16 w-16 rounded-2xl bg-green-700 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-green-200">
                            <MapPin className="h-8 w-8" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-black text-gray-900">Land & Location Assets</CardTitle>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
                                Geostamped operational parameters for buyer trust.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-8">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="farm_name" className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Farm Name</Label>
                            <Input 
                                id="farm_name" 
                                name="farm_name"
                                placeholder="Golden Fields Cooperative" 
                                defaultValue={farmerProfile?.farm_name || ""}
                                className="rounded-xl border-gray-100 focus:ring-green-600 bg-gray-50/30" 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="land_size" className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Total Cultivated Area (Acres)</Label>
                            <Input 
                                id="land_size" 
                                name="land_size"
                                placeholder="12.5" 
                                defaultValue={farmerProfile?.land_size || ""}
                                className="rounded-xl border-gray-100 focus:ring-green-600 bg-gray-50/30" 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location_state" className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">State</Label>
                            <Input 
                                id="location_state" 
                                name="location_state"
                                placeholder="Punjab" 
                                defaultValue={farmerProfile?.location_state || ""}
                                className="rounded-xl border-gray-100 focus:ring-green-600 bg-gray-50/30" 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="village" className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Village</Label>
                            <Input 
                                id="village" 
                                name="village"
                                placeholder="Rampur" 
                                defaultValue={farmerProfile?.village || ""}
                                className="rounded-xl border-gray-100 focus:ring-green-600 bg-gray-50/30" 
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <Label htmlFor="farming_type" className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Farming Methodology</Label>
                            <Input 
                                id="farming_type" 
                                name="farming_type"
                                placeholder="Organic, Hydroponic, Traditional..." 
                                defaultValue={farmerProfile?.farming_type || ""}
                                className="rounded-xl border-gray-100 focus:ring-green-600 bg-gray-50/30" 
                            />
                        </div>
                        
                        <div className="md:col-span-2 pt-4 flex justify-end">
                            <Button className="bg-green-700 hover:bg-green-800 rounded-xl px-8 shadow-lg shadow-green-100">
                                Save Land Details
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card className="border-gray-100 shadow-2xl shadow-gray-100/50 rounded-3xl overflow-hidden ring-1 ring-gray-100">
                <CardHeader className="bg-blue-50/50 border-b border-blue-100 pb-8 pt-8 px-8 flex flex-row items-center justify-between">
                    <div className="flex items-center space-x-6">
                        <div className="h-16 w-16 rounded-2xl bg-blue-700 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-blue-200">
                            <History className="h-8 w-8" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-black text-gray-900">Crop History</CardTitle>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
                                Historical harvest yields to boost credit score and buyer confidence.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="space-y-6">
                        {(!history || history.length === 0) ? (
                            <div className="bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
                                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto text-gray-300 shadow-sm">
                                    <Sprout className="h-6 w-6" />
                                </div>
                                <h4 className="mt-4 text-sm font-bold text-gray-900">No History Recorded</h4>
                                <p className="text-xs text-gray-400 mt-1">Add your previous harvests to build a professional agri-track record.</p>
                                <Button variant="outline" className="mt-6 rounded-xl border-gray-200 text-xs font-bold uppercase tracking-widest h-10 px-6">
                                    <Plus className="h-4 w-4 mr-2" /> Add First Record
                                </Button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {history.map((record: any) => (
                                    <div key={record.id} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between">
                                            <Badge className="bg-green-50 text-green-700 border-0 text-[10px] font-black uppercase">{record.year} • {record.season}</Badge>
                                            <TrendingUp className="h-4 w-4 text-green-600" />
                                        </div>
                                        <h4 className="mt-2 text-lg font-black text-gray-900">{record.crop_name}</h4>
                                        <div className="mt-3 flex items-center space-x-6">
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest uppercase">Yield</p>
                                                <p className="text-sm font-bold text-gray-700">{record.yield} Quintals</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest uppercase">Area</p>
                                                <p className="text-sm font-bold text-gray-700">{record.area} Acres</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" className="h-full border-dashed border-2 border-gray-200 rounded-2xl min-h-[140px] flex flex-col items-center justify-center group hover:border-blue-600/50 hover:bg-blue-50/30 transition-all">
                                    <Plus className="h-6 w-6 text-gray-400 group-hover:text-blue-600 mb-2" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-blue-700">Log New Harvest</span>
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
            <Card className="border-0 bg-green-900 text-white rounded-[2rem] p-8 shadow-2xl shadow-green-200/50 relative overflow-hidden">
                <div className="relative z-10">
                    <Badge className="bg-white/10 text-white border-0 mb-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                        Trust Metrics
                    </Badge>
                    <h2 className="text-2xl font-black uppercase tracking-tight">
                        Profile <br/>Strength <span className="text-green-400">82%</span>
                    </h2>
                    <div className="mt-8 space-y-4">
                        <div className="flex items-start space-x-3">
                            <div className="h-5 w-5 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                 <Plus className="h-3 w-3 text-green-400" />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black uppercase">Land Details</h4>
                                <p className="text-[10px] font-bold text-white/50">Complete for visibility.</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="h-5 w-5 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                 <Plus className="h-3 w-3 text-green-400" />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black uppercase">Soil Health Report</h4>
                                <p className="text-[10px] font-bold text-white/50">Coming Soon: AI Analysis.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Sprout className="h-32 w-32" />
                </div>
            </Card>

            <Card className="border-gray-100 shadow-xl rounded-3xl p-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Why fill this?</h4>
                <div className="space-y-4">
                    <div className="p-3 bg-gray-50 rounded-2xl flex items-start space-x-3">
                         <TrendingUp className="h-5 w-5 text-green-700 mt-0.5" />
                         <div>
                            <p className="text-xs font-bold text-gray-900 uppercase">Better Credit</p>
                            <p className="text-[10px] text-gray-500 mt-1">Proof of yield history helps in getting easier farm loans.</p>
                         </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-2xl flex items-start space-x-3">
                         <Info className="h-5 w-5 text-blue-700 mt-0.5" />
                         <div>
                            <p className="text-xs font-bold text-gray-900 uppercase">Buyer Confidence</p>
                            <p className="text-[10px] text-gray-500 mt-1">Bulk buyers prioritize farmers with consistent history targets.</p>
                         </div>
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
