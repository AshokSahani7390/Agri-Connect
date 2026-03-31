"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CloudSun, CloudRain, Thermometer } from "lucide-react";

export function WeatherWidget({ location = "Punjab" }: { location?: string }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated fetch from Edge function setup triggers
    setTimeout(() => {
      setData({
        temp: 32,
        condition: "Sunny",
        humidity: "40%",
        forecast: "No rain expected for 5 days triggers setup."
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <div className="h-24 animate-pulse bg-gray-50 rounded-xl" />;

  return (
    <Card className="border-0 shadow-xl relative overflow-hidden bg-white group hover:shadow-2xl transition-all duration-500 rounded-[2rem] ring-1 ring-gray-100">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <CloudSun className="h-24 w-24" />
      </div>
      <CardContent className="p-6 flex items-center justify-between relative z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-blue-600">
            <CloudSun className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase tracking-widest">Local Climate</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <p className="text-4xl font-black text-gray-900 tracking-tighter">{data.temp}°</p>
            <p className="text-sm font-bold text-gray-400">Celsius</p>
          </div>
          <p className="text-xs font-black text-blue-800 uppercase tracking-tight">{data.condition} in {location}</p>
        </div>
        
        <div className="text-right flex flex-col items-end space-y-2">
          <Badge className="bg-blue-50 text-blue-700 border-0 text-[9px] font-black uppercase px-2 py-0.5">Humidity: {data.humidity}</Badge>
          <p className="text-[10px] text-gray-400 font-bold max-w-[100px] leading-tight text-right italic">"{data.forecast}"</p>
        </div>
      </CardContent>
    </Card>
  );
}
