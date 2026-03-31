import React from "react";
import { getFarmerSubscription } from "@/features/farmers/actions";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Crown, Package, CreditCard, User, Bell, ChevronRight, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default async function SettingsPage() {
  const data = await getFarmerSubscription();

  if (!data) return (
       <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-gray-500 text-sm">Please finish onboarding to access settings framing.</p>
       </div>
  );

  const { profile, subscription, activeListings } = data;
  const isFree = subscription.plan_type === "free";
  const listingLimit = isFree ? 3 : 50;
  const usagePercent = (activeListings / listingLimit) * 100;

  return (
    <div className="space-y-10 pb-20 pt-4 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 uppercase">
            Account <span className="text-green-700">Settings</span>
          </h1>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">
            Manage your professional identity and operational subscription buffers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-gray-100 shadow-2xl shadow-gray-100/50 rounded-3xl overflow-hidden ring-1 ring-gray-100">
                <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-8 pt-8 px-8">
                    <div className="flex items-center space-x-6">
                        <div className="h-20 w-20 rounded-3xl bg-green-700 flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-green-200">
                            {profile.full_name?.[0] || "F"}
                        </div>
                        <div>
                            <div className="flex items-center space-x-3">
                                <CardTitle className="text-2xl font-black text-gray-900">{profile.full_name || "New Farmer"}</CardTitle>
                                {profile.is_verified && (
                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0 rounded-lg px-2 py-0.5 text-[10px] font-black uppercase">
                                        Verified
                                    </Badge>
                                )}
                            </div>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
                                {profile.role} • Joined {new Date().getFullYear()}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email Address</label>
                        <p className="text-sm font-bold text-gray-700">{profile.email}</p>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Phone Number</label>
                        <p className="text-sm font-bold text-gray-700">{profile.phone || "Not provided"}</p>
                    </div>
                </CardContent>
                <CardFooter className="bg-gray-50/30 border-t border-gray-100 px-8 py-4 justify-between">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Clerk-managed authentication triggers.</p>
                    <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-tighter" asChild>
                         <Link href="/user-profile">Edit Profile <ChevronRight className="ml-1 h-3 w-3" /></Link>
                    </Button>
                </CardFooter>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <Card className="border-gray-100 shadow-xl rounded-3xl p-6 hover:border-green-100 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                        <div className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-green-50 group-hover:text-green-600 transition-all">
                             <Bell className="h-6 w-6" />
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-300" />
                    </div>
                    <div className="mt-4">
                        <h3 className="text-sm font-black text-gray-900 uppercase">Notifications</h3>
                        <p className="text-xs font-bold text-gray-400 mt-1">Configure price alerts & inquiry triggers.</p>
                    </div>
                </Card>
                <Card className="border-gray-100 shadow-xl rounded-3xl p-6 hover:border-blue-100 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                        <div className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                             <CreditCard className="h-6 w-6" />
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-300" />
                    </div>
                    <div className="mt-4">
                        <h3 className="text-sm font-black text-gray-900 uppercase">Payment Methods</h3>
                        <p className="text-xs font-bold text-gray-400 mt-1">Save cards for faster subscription steps.</p>
                    </div>
                </Card>
            </div>
        </div>

        {/* Subscription Sidebar */}
        <div className="space-y-6">
            <Card className="border-gray-100 shadow-2xl rounded-3xl overflow-hidden ring-2 ring-gray-50">
                <div className="bg-gradient-to-br from-gray-900 to-black p-8 text-white relative">
                    <div className="relative z-10">
                        <Badge className="bg-white/10 text-white border-0 mb-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {subscription.plan_type} Tier
                        </Badge>
                        <h2 className="text-2xl font-black uppercase tracking-tight">
                            {isFree ? "Starter Plan" : "Pro Farmer"}
                        </h2>
                        <p className="text-gray-400 text-xs font-bold mt-2 leading-relaxed">
                            {isFree 
                                ? "Basic operational limits for starting farmers." 
                                : "Professional industrial-scale trade features."}
                        </p>

                        {!isFree && (
                             <div className="mt-6 flex items-center space-x-2 text-green-400">
                                <CheckCircle2 className="h-4 w-4" />
                                <span className="text-[10px] font-black uppercase">Active Subscription</span>
                             </div>
                        )}
                    </div>
                    {isFree && (
                         <div className="absolute top-0 right-0 p-4 opacity-20">
                             <AlertTriangle className="h-12 w-12 text-white" />
                         </div>
                    )}
                </div>

                <CardContent className="p-8 space-y-8">
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                             <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Active Listings</span>
                             <span className="text-xs font-black text-gray-900">{activeListings} / {listingLimit}</span>
                        </div>
                        <Progress value={usagePercent} className="h-2.5 bg-gray-100 rounded-full" />
                        {isFree && usagePercent > 60 && (
                             <p className="text-[10px] font-bold text-orange-600 flex items-center uppercase">
                                <AlertTriangle className="h-3 w-3 mr-1" /> Approaching free limit buffers.
                             </p>
                        )}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-gray-100">
                        <div className="flex items-start space-x-3">
                            <div className="h-5 w-5 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                 <CheckCircle2 className="h-3 w-3 text-green-600" />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-gray-900 uppercase">Verified Badge</h4>
                                <p className="text-[10px] font-bold text-gray-400">{isFree ? "Manual only" : "Instant validation"}</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="h-5 w-5 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                 <CheckCircle2 className="h-3 w-3 text-green-600" />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-gray-900 uppercase">Priority Leads</h4>
                                <p className="text-[10px] font-bold text-gray-400">{isFree ? "Standard queue" : "Instant notifications"}</p>
                            </div>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="p-8 pt-0">
                    <Button 
                        className={`w-full rounded-2xl h-14 text-xs font-black uppercase tracking-widest transition-all ${
                            isFree ? "bg-green-700 hover:bg-green-800 shadow-xl shadow-green-100" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                        }`}
                        asChild
                    >
                         <Link href="/pricing">
                            {isFree ? "Upgrade to Pro" : "Manage Plan"}
                         </Link>
                    </Button>
                </CardFooter>
            </Card>

            <Card className="border-0 bg-blue-50/50 rounded-3xl p-6">
                <div className="flex items-center space-x-3 text-blue-700">
                     <Crown className="h-5 w-5" />
                     <h4 className="text-xs font-black uppercase tracking-widest">Enterprise Support</h4>
                </div>
                <p className="text-[11px] font-medium text-blue-600/80 mt-2 leading-relaxed">
                    Custom operational solutions for large-scale cooperative farms and procurement agencies.
                </p>
                <Button variant="link" className="text-blue-700 p-0 h-auto text-[10px] font-black uppercase mt-4">
                    Contact Sales <ChevronRight className="ml-0.5 h-3 w-3" />
                </Button>
            </Card>
        </div>
      </div>
    </div>
  );
}
