"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, BookOpen, ExternalLink, ShieldCheck, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchSchemesAction } from "@/features/schemes/actions";

export default function GovSchemesPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      // Mock farmer context for now
      const res = await searchSchemesAction(query, { state: "Punjab", landSize: "5 acres" });
      if (res.error) {
        setError(res.error);
      } else {
        setResults(res);
      }
    } catch (err) {
      setError("AI Search encountered an error thresholds.");
    } finally {
      setLoading(false);
    }
  };

  const DEFAULT_SCHEMES = [
    { name: "PM-KISAN", category: "Financial Support", description: "Direct benefit transfer of ₹6000/year." },
    { name: "PMFBY", category: "Crop Insurance", description: "Safe-guard against harvest loss thresholds." },
    { name: "Soil Health Card", category: "Scientific Aid", description: "Free testing for optimized fertilizer mix." }
  ];

  return (
    <div className="space-y-8 pb-20">
      <div className="bg-gradient-to-br from-green-800 to-green-950 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden ring-4 ring-green-50">
        <div className="relative z-10 space-y-4 max-w-2xl">
            <Badge className="bg-white/10 text-white border-0 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                Government Scheme AI
            </Badge>
            <h1 className="text-4xl font-black uppercase tracking-tight leading-none">
                Unlock <span className="text-green-400">Agricultural Benefits</span>
            </h1>
            <p className="text-xs font-bold text-green-100 uppercase tracking-widest mt-2 opacity-80">
                AI-powered search for central and state subsidies, grants & welfare policies.
            </p>

            <div className="pt-8 relative flex items-center group">
                <Search className="absolute left-4 h-5 w-5 text-green-400 group-focus-within:text-white transition-colors" />
                <Input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Search for 'subsidies on tractors' or 'crop insurance'..." 
                    className="h-14 pl-12 pr-44 bg-white/10 border-0 text-white placeholder:text-green-200/50 rounded-2xl focus-visible:ring-2 focus-visible:ring-green-400 text-sm font-bold shadow-inner"
                />
                <Button 
                    onClick={handleSearch}
                    disabled={loading || !query}
                    className="absolute right-2 h-10 bg-green-500 hover:bg-green-400 text-green-950 font-black uppercase text-[10px] rounded-xl px-6 shadow-lg shadow-green-950/50"
                >
                    {loading ? "Analyzing..." : "Ask Scheme AI"}
                </Button>
            </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
            <ShieldCheck className="h-48 w-48" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
                {results.length > 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Recommended Schemes</h4>
                        <div className="space-y-4">
                            {results.map((scheme: any, i: number) => (
                                <Card key={i} className="border-gray-100 shadow-2xl shadow-gray-100/50 rounded-3xl overflow-hidden hover:border-green-200 transition-all group">
                                    <CardHeader className="bg-gray-50/50 p-6 flex flex-row items-center justify-between border-b border-gray-100/50">
                                        <div className="flex items-center space-x-4">
                                            <div className="h-10 w-10 bg-green-700 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-green-100">
                                                <BookOpen className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg font-black text-gray-900">{scheme.name}</CardTitle>
                                                <Badge className="bg-blue-50 text-blue-700 border-0 text-[9px] font-black uppercase px-2">{scheme.type}</Badge>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon" className="rounded-full group-hover:bg-green-50 group-hover:text-green-700">
                                            <ExternalLink className="h-4 w-4" />
                                        </Button>
                                    </CardHeader>
                                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Key Benefits</p>
                                            <p className="text-sm font-bold text-gray-700 leading-relaxed">{scheme.benefits}</p>
                                        </div>
                                        <div className="space-y-1.5">
                                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">How to Apply</p>
                                            <p className="text-xs font-medium text-gray-500 leading-relaxed">{scheme.howToApply}</p>
                                        </div>
                                    </CardContent>
                                    <div className="px-6 py-3 bg-gray-50/30 border-t border-gray-100">
                                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Eligibility: {scheme.eligibility}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Popular Quick Links</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {DEFAULT_SCHEMES.map((s, i) => (
                                <Card key={i} className="border-gray-100 shadow-xl rounded-3xl p-5 hover:bg-green-50 transition-colors cursor-pointer border-2 border-transparent">
                                    <Badge className="bg-gray-100 text-gray-600 border-0 mb-3 text-[9px] font-bold uppercase">{s.category}</Badge>
                                    <p className="text-sm font-black text-gray-900 leading-none">{s.name}</p>
                                    <p className="text-[11px] text-gray-500 mt-2 font-medium leading-tight">{s.description}</p>
                                </Card>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <div className="space-y-6">
            <Card className="border-gray-100 shadow-xl rounded-3xl p-8 bg-blue-50/30 relative overflow-hidden">
                <div className="relative z-10">
                    <HelpCircle className="h-8 w-8 text-blue-700 mb-4" />
                    <h3 className="text-lg font-black text-gray-900 uppercase leading-none">Need Help applying?</h3>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">Connect with a dedicated Facilitator.</p>
                    <p className="text-[11px] text-blue-700 font-medium mt-4 leading-relaxed bg-white/50 p-3 rounded-xl border border-blue-100">
                        Our verified field agents can help you complete documentation for a success-backed application.
                    </p>
                    <Button className="w-full mt-6 bg-blue-700 hover:bg-blue-800 rounded-2xl h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-100">
                        Request Assistance
                    </Button>
                </div>
            </Card>

            <Card className="border-gray-100 shadow-sm rounded-3xl p-6">
                <div className="flex items-center space-x-2 text-green-700 mb-4 ring-2 ring-green-50 p-3 rounded-2xl w-fit">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Expert Tip</span>
                </div>
                <p className="text-xs font-bold text-gray-900 leading-relaxed italic">
                    "Farmers in Punjab with soil health card certificates get an extra 15% subsidy on micro-irrigation equipment this month."
                </p>
            </Card>
        </div>
      </div>
    </div>
  );
}
