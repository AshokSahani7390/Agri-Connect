"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { TrendingUp, Award, Activity } from "lucide-react";

const PRICE_DATA = [
  { month: "Jan", tomato: 2200, wheat: 2100 },
  { month: "Feb", tomato: 2500, wheat: 2125 },
  { month: "Mar", tomato: 2400, wheat: 2150 },
  { month: "Apr", tomato: 2800, wheat: 2180 },
];

const INQUIRY_DATA = [
  { month: "Jan", value: 5 },
  { month: "Feb", value: 12 },
  { month: "Mar", value: 8 },
  { month: "Apr", value: 18 },
];

const chartConfig = {
  tomato: {
    label: "Tomato",
    color: "#22c55e",
  },
  wheat: {
    label: "Wheat",
    color: "#eab308",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Performance Analytics</h1>
        <p className="text-xs text-gray-500">Track demand spikes and standard thresholds securely.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <Card className="border-gray-100 shadow-sm p-4 relative overflow-hidden bg-gradient-to-br from-green-50/30 to-white">
            <p className="text-xs text-green-700 font-bold flex items-center"><Award className="h-4 w-4 mr-1" /> Top Crop</p>
            <p className="text-xl font-black text-gray-900 mt-1">Organic Tomatoes</p>
            <p className="text-xs text-gray-500 mt-0.5">Yielding top margins this month triggers.</p>
         </Card>
         <Card className="border-gray-100 shadow-sm p-4 relative overflow-hidden">
            <p className="text-xs text-blue-700 font-bold flex items-center"><Activity className="h-4 w-4 mr-1" /> Views</p>
            <p className="text-xl font-black text-gray-900 mt-1">1,240</p>
            <p className="text-xs text-gray-500 mt-0.5">+12% from previous month filters triggers.</p>
         </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card className="border-gray-100 shadow-sm">
            <CardHeader>
               <CardTitle className="text-sm font-bold flex items-center">
                 <TrendingUp className="h-4 w-4 mr-1.5 text-green-600" />
                 Price Trend Analysis
               </CardTitle>
               <CardDescription className="text-xs">Average Mandi rates/Quintal streams thresholds.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-64 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={PRICE_DATA}>
                        <defs>
                           <linearGradient id="colorTomato" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="tomato" stroke="#22c55e" fillOpacity={1} fill="url(#colorTomato)" strokeWidth={2} />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </CardContent>
         </Card>

         <Card className="border-gray-100 shadow-sm">
            <CardHeader>
               <CardTitle className="text-sm font-bold flex items-center">
                 Inquiry Volume Spikes
               </CardTitle>
               <CardDescription className="text-xs">Response benchmarks framing securely setups accurately.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-64 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={INQUIRY_DATA}>
                        <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#eff6ff" strokeWidth={2} />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
