"use client";
 
import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target } from "lucide-react";
 
export function MarketWidget() {
  const [prices, setPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    async function fetchMarketData() {
        try {
            const apiKey = process.env.NEXT_PUBLIC_GOV_DATA_API_KEY;
            const res = await fetch(`https://api.data.gov.in/resource/9ef27130-7d09-46f7-b741-18c2798ffc7a?api-key=${apiKey}&format=json&offset=0&limit=5`);
            const result = await res.json();
            
            const records = result.records.map((r: any) => ({
                crop: r.commodity,
                market: r.market,
                price: `₹${r.modal_price}`,
                unit: "Quintal",
                trend: Number(r.modal_price) > 2000 ? "up" : "stable"
            }));
            setPrices(records);
        } catch (err) {
            console.error("Market error:", err);
            // Fallback mock setup if key thresholds fail
            setPrices([
                { crop: "Tomato", market: "Azadpur", price: "₹2,400", unit: "Quintal", trend: "up" },
                { crop: "Wheat", market: "Khanna", price: "₹2,125", unit: "Quintal", trend: "stable" }
            ]);
        } finally {
            setLoading(false);
        }
    }
    fetchMarketData();
  }, []);
 
  if (loading) return <div className="h-24 animate-pulse bg-gray-100/50 rounded-2xl" />;
 
  return (
    <Card className="border-gray-100 shadow-sm bg-gradient-to-br from-green-50/50 to-white rounded-2xl">
      <CardHeader className="p-4 pb-2">
         <CardTitle className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
            <Target className="h-3 w-3 mr-2 text-green-700" />
            Live Mandi Benchmarks
         </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-2">
         {prices.map((item, i) => (
           <div key={i} className="flex items-center justify-between p-3 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all shadow-sm bg-white/40">
              <div className="flex-1">
                <p className="text-xs font-black text-gray-900 leading-none">{item.crop}</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">{item.market}</p>
              </div>
              <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-black text-green-800">{item.price}</p>
                    <p className="text-[9px] text-gray-400 font-medium">/{item.unit}</p>
                  </div>
                  <div className={`p-1 rounded-full ${item.trend === "up" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
                    {item.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <div className="h-3 w-3 flex justify-center items-center font-bold">~</div>}
                  </div>
              </div>
           </div>
         ))}
      </CardContent>
    </Card>
  );
}
