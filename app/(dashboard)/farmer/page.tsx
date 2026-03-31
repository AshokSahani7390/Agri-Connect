import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare, ListOrdered, Eye, TrendingUp, Calendar, Sparkles, BookOpen, User, Zap, Search } from "lucide-react";
import Link from "next/link";
import { WeatherWidget } from "@/components/dashboard/WeatherWidget";
import { MarketWidget } from "@/components/dashboard/MarketWidget";
import { getFarmerDashboardStats, getRecentInquiries } from "@/features/farmers/actions";
import { formatDistanceToNow } from "date-fns";
 
import { DemandAnalytics } from "@/components/dashboard/DemandAnalytics";

export default async function FarmerDashboard() {
  const statsData = await getFarmerDashboardStats();
  const inquiriesResult = await getRecentInquiries();
  const recentInquiries = Array.isArray(inquiriesResult) ? inquiriesResult : [];

  const STATS = [
    { label: "Active Listings", value: statsData.listingsCount.toString(), icon: ListOrdered, color: "text-blue-600 bg-blue-50" },
    { label: "New Inquiries", value: statsData.activeInquiries.toString(), icon: MessageSquare, color: "text-green-600 bg-green-50" },
    { label: "Total Reach", value: statsData.totalInquiries.toString(), icon: Eye, color: "text-purple-600 bg-purple-50" },
    { label: "AI Prediction", value: "+18%", icon: TrendingUp, color: "text-amber-600 bg-amber-50" },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">
            Farmer <span className="text-green-700">Hub</span>
          </h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Digital Agriculture Command System v2.1</p>
        </div>
        <div className="flex items-center space-x-3">
            <Button variant="outline" className="rounded-xl border-gray-200 text-xs font-black uppercase tracking-widest shadow-sm" asChild>
                <Link href="/farmer/profile">
                    <User className="h-4 w-4 mr-2" />
                    Smart Profile
                </Link>
            </Button>
            <Button className="bg-green-700 hover:bg-green-800 shadow-xl shadow-green-100 rounded-xl px-6 text-xs font-black uppercase tracking-widest" asChild>
                <Link href="/farmer/listings/new">
                    <Plus className="h-4 w-4 mr-2" />
                    New Listing
                </Link>
            </Button>
        </div>
      </div>

      {/* AI Quick Actions Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/farmer/diagnose" className="group">
            <Card className="border-0 bg-blue-700 text-white p-6 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all relative overflow-hidden">
                <div className="relative z-10">
                    <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-tight">AI Crop Doctor</h3>
                    <p className="text-[10px] text-blue-100 font-bold uppercase tracking-widest mt-1">Run Tissue Analysis</p>
                </div>
                <Zap className="absolute -right-4 -bottom-4 h-24 w-24 text-white/10 group-hover:scale-110 transition-transform" />
            </Card>
        </Link>
        <Link href="/farmer/schemes" className="group">
            <Card className="border-0 bg-green-900 text-white p-6 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all relative overflow-hidden">
                <div className="relative z-10">
                    <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                        <BookOpen className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-tight">Gov Schemes</h3>
                    <p className="text-[10px] text-green-100 font-bold uppercase tracking-widest mt-1">Find Subsidies</p>
                </div>
                <Search className="absolute -right-4 -bottom-4 h-24 w-24 text-white/10 group-hover:scale-110 transition-transform" />
            </Card>
        </Link>
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 p-6 rounded-[2rem] shadow-lg flex flex-col justify-center">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">AI Voice Assistant</p>
            <p className="text-sm font-bold text-gray-900 leading-tight">"नमस्ते, अपने खेत के बारे में कुछ भी पूछें"</p>
            <div className="mt-4 flex items-center space-x-2">
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] font-black text-green-700 uppercase">Live & Ready</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <Card key={stat.label} className="border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-2xl ring-1 ring-gray-100/50">
            <CardContent className="p-5 flex items-center space-x-4">
              <div className={`p-4 rounded-2xl ${stat.color} shadow-inner`}>
                {React.createElement(stat.icon, { className: "h-6 w-6" })}
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900 tracking-tighter">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-gray-100 shadow-xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-gray-100">
            <CardHeader className="p-8 bg-gray-50/50 border-b border-gray-100">
              <div className="flex items-center justify-between">
                 <CardTitle className="text-base font-black uppercase tracking-widest text-gray-900 flex items-center">
                    <MessageSquare className="h-4 w-4 mr-2 text-green-700" />
                    Buyer Intent Stream
                 </CardTitle>
                 <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-tighter text-green-700" asChild>
                   <Link href="/farmer/inquiries">All Inquiries <Plus className="ml-1 h-3 w-3" /></Link>
                 </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
               {recentInquiries.length === 0 ? (
                 <div className="p-16 text-center space-y-3">
                    <div className="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300 shadow-inner">
                       <MessageSquare className="h-8 w-8" />
                    </div>
                    <p className="text-sm font-black text-gray-900 uppercase">No Active Inquiries</p>
                    <p className="text-xs text-gray-400 font-medium max-w-[200px] mx-auto">Update your listings or share them to attract global buyers.</p>
                 </div>
               ) : (
                 <div className="divide-y divide-gray-100">
                    {recentInquiries.map((inq: any) => (
                      <div key={inq.id} className="p-6 flex items-center justify-between hover:bg-green-50/30 transition-all cursor-pointer group">
                         <div className="flex items-center space-x-6">
                            <div className="h-12 w-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-800 font-black shadow-sm group-hover:scale-110 transition-transform">
                               {inq.profiles?.full_name?.charAt(0) || "B"}
                            </div>
                            <div>
                               <p className="text-sm font-black text-gray-900 uppercase">{inq.profiles?.full_name || "Enterprise Buyer"}</p>
                               <p className="text-[10px] text-gray-500 font-bold uppercase mt-1 tracking-tight">Interested in <span className="text-green-700">{inq.crop_listings?.title}</span></p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-sm font-black text-green-800">₹{inq.offered_price || "Market"}</p>
                            <div className="flex items-center text-[9px] text-gray-400 mt-1 font-black uppercase">
                               <Calendar className="h-3 w-3 mr-1" />
                               {formatDistanceToNow(new Date(inq.created_at))} ago
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
               )}
            </CardContent>
          </Card>

          {/* New AI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <DemandAnalytics />
             <div className="bg-green-700 p-8 rounded-[2.5rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                   <h3 className="text-2xl font-black uppercase tracking-tighter leading-tight italic">Your harvest is reaching 500+ global traders.</h3>
                   <p className="text-xs text-green-100 font-bold mt-4 uppercase tracking-widest">Active Search Heatmap: Live</p>
                </div>
                <div className="relative z-10 mt-8">
                   <Button size="lg" className="bg-white text-green-700 font-black uppercase text-xs tracking-widest px-8 rounded-2xl hover:bg-green-50 shadow-xl" asChild>
                       <Link href="/farmer/analytics">Explore Heatmap</Link>
                   </Button>
                </div>
                <div className="absolute -right-12 -bottom-12 h-64 w-64 bg-white/5 rounded-full group-hover:scale-125 transition-transform duration-700" />
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <WeatherWidget />
          <MarketWidget />
          
          <Card className="border-0 bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 shadow-lg">
             <div className="flex items-center space-x-2 text-orange-700 mb-2">
                <TrendingUp className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Market Insight</span>
             </div>
             <p className="text-sm font-bold text-gray-900">Wheat prices in Khanna are expected to rise by 5% next week.</p>
             <Link href="/farmer/analytics" className="text-[10px] font-black text-orange-700 uppercase mt-4 block hover:underline">View Prediction Report</Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
