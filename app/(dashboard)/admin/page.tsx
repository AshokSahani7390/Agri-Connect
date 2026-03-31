"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, CreditCard, TrendingUp, Handshake } from "lucide-react";

const ADMIN_STATS = [
  { label: "Total Farmers", value: "450", icon: Users, color: "text-green-600 bg-green-50" },
  { label: "Total Buyers", value: "112", icon: Handshake, color: "text-blue-600 bg-blue-50" },
  { label: "Earnings (Gross)", value: "₹45,200", icon: CreditCard, color: "text-amber-600 bg-amber-50" },
  { label: "Platform Growth", value: "+15%", icon: TrendingUp, color: "text-purple-600 bg-purple-50" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Platform Admin Operations</h1>
        <p className="text-xs text-gray-500">Manage SaaS subscriptions tiers and analytics setups thresholds securely logs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {ADMIN_STATS.map((stat) => (
          <Card key={stat.label} className="border-gray-100 shadow-sm">
            <CardContent className="p-4 flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                {React.createElement(stat.icon, { className: "h-5 w-5" })}
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                <p className="text-xl font-extrabold text-gray-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card className="border-gray-100 shadow-sm">
            <CardHeader>
               <CardTitle className="text-sm font-bold">Pending Seller Verifications</CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-xs text-center text-gray-400 py-6">All farmer profiles are currently verified.</p>
            </CardContent>
         </Card>

         <Card className="border-gray-100 shadow-sm">
            <CardHeader>
               <CardTitle className="text-sm font-bold">System Health</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                     <span className="text-gray-600">Postgres Database</span>
                     <span className="text-green-600 font-bold">Healthy</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                     <span className="text-gray-600">Vector node node indices</span>
                     <span className="text-green-600 font-bold">Healthy</span>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
