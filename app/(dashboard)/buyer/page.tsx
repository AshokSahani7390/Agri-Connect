"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, MessageSquare, Heart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

const STATS = [
  { label: "Active Inquiries", value: "4", icon: MessageSquare, color: "text-blue-600 bg-blue-50", href: "/buyer/inquiries" },
  { label: "Saved Listings", value: "11", icon: Heart, color: "text-red-600 bg-red-50", href: "/buyer/saved" },
  { label: "Search Queries", value: "32", icon: Search, color: "text-green-600 bg-green-50", href: "/buyer/search" },
  { label: "Offers Sent", value: "2", icon: TrendingUp, color: "text-amber-600 bg-amber-50", href: "/buyer/inquiries" },
];

export default function BuyerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Buyer Dashboard</h1>
          <p className="text-xs text-gray-500">Welcome back. Discover verified agricultural supplies limits setup.</p>
        </div>
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link href="/buyer/search">
            <Search className="h-4 w-4 mr-1.5" />
            Search Crops
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Link href={stat.href} className="block">
              <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4 flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    {React.createElement(stat.icon, { className: "h-5 w-5" })}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                    <p className="text-xl font-black text-gray-900">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-center text-gray-400 py-4">No recent inquiries to display logs.</p>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Saved Listings Alerts</CardTitle>
          </CardHeader>
          <CardContent>
             <Link href="/buyer/search" className="p-4 bg-green-50 rounded-xl flex items-center justify-between border border-green-100/50 hover:bg-green-100/80 transition-colors cursor-pointer block">
               <div>
                 <p className="text-sm font-bold text-green-800">New Potato loaded</p>
                 <p className="text-xs text-green-700 mt-1">Directly loaded from your tracked Punjab location thresholds safely.</p>
               </div>
               <span className="px-2.5 py-0.5 bg-green-200 text-green-800 rounded-full text-xs font-bold">New</span>
             </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
