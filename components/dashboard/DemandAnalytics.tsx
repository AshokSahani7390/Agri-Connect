import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, ArrowUpRight, BarChart3, Map } from "lucide-react";

const DEMAND_DATA = [
  { crop: "BASMATI RICE", trend: "+12%", color: "bg-green-500", region: "Punjab" },
  { crop: "KASHMIRI APPLES", trend: "+24%", color: "bg-red-500", region: "JK" },
  { crop: "ORGANIC TURMERIC", trend: "+8%", color: "bg-amber-500", region: "Telangana" },
  { crop: "SWEET POTATO", trend: "+15%", color: "bg-purple-500", region: "Bihar" },
];

export function DemandAnalytics() {
  return (
    <Card className="border-gray-100 shadow-2xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-gray-100">
      <CardHeader className="p-8 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-black uppercase tracking-widest text-gray-900 flex items-center">
            <TrendingUp className="h-4 w-4 mr-2 text-green-700" />
            AI Global Demand Forecast
          </CardTitle>
          <BarChart3 className="h-4 w-4 text-gray-300" />
        </div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Real-time buyer search trends thresholds indicators</p>
      </CardHeader>
      <CardContent className="p-8 pt-2 space-y-6">
        <div className="space-y-4">
          {DEMAND_DATA.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between group">
              <div className="flex items-center space-x-4">
                <div className={`h-1.5 w-1.5 rounded-full ${item.color} shadow-sm group-hover:scale-150 transition-transform`} />
                <div>
                  <p className="text-xs font-black text-gray-900 uppercase tracking-tight">{item.crop}</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center mt-0.5">
                    <Map className="h-2.5 w-2.5 mr-1" /> {item.region}
                  </p>
                </div>
              </div>
              <div className="flex items-center text-green-700 font-black text-xs bg-green-50 px-2 py-1 rounded-lg">
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                {item.trend}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
           <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Prediction Confidence</p>
              <div className="h-1 w-32 bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-green-700 w-[92%]" />
              </div>
           </div>
           <p className="text-xs font-black text-green-700 italic">92% Accurate</p>
        </div>
      </CardContent>
    </Card>
  );
}
