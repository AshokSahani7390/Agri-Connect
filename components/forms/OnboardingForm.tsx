"use client";

import React, { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Wheat, ShoppingCart, ArrowRight, MapPin, Building, LandPlot } from "lucide-react";
import { onboardingAction } from "@/features/auth/actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function OnboardingForm() {
  const [role, setRole] = useState<"farmer" | "buyer" | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleRoleSelect = (selectedRole: "farmer" | "buyer") => {
    setRole(selectedRole);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      try {
        const result = await onboardingAction(formData);
        if (result.success) {
          toast.success("Profile fully configured!");
          router.push(`/${role}`);
        } else {
          toast.error(result.error || "Onboarding failed trackers.");
        }
      } catch (err) {
        toast.error("Network error thresholds.");
      }
    });
  };

  if (!role) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button 
          onClick={() => handleRoleSelect("farmer")}
          className="group p-8 bg-white border-2 border-gray-100 hover:border-green-600 hover:shadow-2xl hover:shadow-green-100 rounded-3xl transition-all text-center space-y-6"
        >
           <div className="h-16 w-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto text-green-700 group-hover:scale-110 group-hover:bg-green-700 group-hover:text-white transition-all duration-500">
              <Wheat className="h-8 w-8" />
           </div>
           <div>
              <p className="text-xl font-black text-gray-900 uppercase tracking-tight">I'm a Farmer</p>
              <p className="text-xs text-gray-500 mt-2 font-medium">List crops, analyze market trends, and secure direct buyers.</p>
           </div>
        </button>

        <button 
          onClick={() => handleRoleSelect("buyer")}
          className="group p-8 bg-white border-2 border-gray-100 hover:border-blue-600 hover:shadow-2xl hover:shadow-blue-100 rounded-3xl transition-all text-center space-y-6"
        >
           <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-700 group-hover:scale-110 group-hover:bg-blue-700 group-hover:text-white transition-all duration-500">
              <ShoppingCart className="h-8 w-8" />
           </div>
           <div>
              <p className="text-xl font-black text-gray-900 uppercase tracking-tight">I'm a Buyer</p>
              <p className="text-xs text-gray-500 mt-2 font-medium">Discover verified harvests and purchase bulk procurement volumes.</p>
           </div>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <input type="hidden" name="role" value={role} />
      
      <div className="space-y-6">
        <div className="space-y-2">
           <Label htmlFor="full_name" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Professional Identity</Label>
           <Input id="full_name" name="full_name" placeholder="Agent Full Name" required className="h-14 rounded-xl border-gray-100" />
        </div>

        <div className="space-y-2">
           <Label htmlFor="location" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Headquarters Hub</Label>
           <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input id="location" name="location" placeholder="Market Location (e.g. Ludhiana, Punjab)" required className="pl-11 h-14 rounded-xl border-gray-100" />
           </div>
        </div>

        {role === "farmer" && (
          <div className="space-y-2">
             <Label htmlFor="farm_size" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Cultivation Footprint (Acres)</Label>
             <div className="relative">
                <LandPlot className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input id="farm_size" name="farm_size" type="number" placeholder="Total Farm Size" className="pl-11 h-14 rounded-xl border-gray-100" />
             </div>
          </div>
        )}

        {role === "buyer" && (
           <div className="space-y-2">
              <Label htmlFor="company" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Procurement Entity</Label>
              <div className="relative">
                 <Building className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                 <Input id="company" name="company" placeholder="Business Name" className="pl-11 h-14 rounded-xl border-gray-100" />
              </div>
           </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
          <Button 
            type="button" 
            variant="ghost" 
            onClick={() => setRole(null)} 
            className="h-14 font-bold text-gray-400 rounded-xl"
          >
             Go Back
          </Button>
          <Button 
            disabled={isPending}
            type="submit" 
            className={`flex-1 h-14 font-black uppercase tracking-widest rounded-xl shadow-xl transition-all ${
              role === "farmer" ? "bg-green-700 hover:bg-green-800 shadow-green-100" : "bg-blue-700 hover:bg-blue-800 shadow-blue-100"
            }`}
          >
            {isPending ? "Configuring..." : "Complete Setup"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
      </div>
    </form>
  );
}
