"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <div className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-gradient-to-b from-green-50/50 via-white to-white overflow-hidden min-h-screen flex items-center">

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 bg-green-100/80 px-4 py-1.5 rounded-full border border-green-200/50 mb-6"
          >
            <ShieldCheck className="h-4 w-4 text-green-800" />
            <span className="text-xs font-semibold text-green-800 tracking-wide uppercase">
              100% Verified Agriculture Network
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6"
          >
            Empowering Agriculture <br />
            With <span className="text-green-700">Digital Commerce</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Bridging the gap between farmers and buyers. List verified crops, discover marketplace demands, and securely diagnose crop health with <span className="font-bold text-green-800">AI-powered insights</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button size="lg" className="bg-green-700 hover:bg-green-800 px-8 h-12 text-base font-semibold w-full sm:w-auto" asChild>
              <Link href="/sign-up">
                Start Listing Crops
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="px-8 h-12 text-base font-semibold w-full sm:w-auto" asChild>
              <Link href="/buyer/search">
                Browse Listings
              </Link>
            </Button>
          </motion.div>

          {/* Floating Metrics Cards or UI Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { label: "Active Listings", value: "4,200+", icon: Leaf },
              { label: "Trade Pipelines", value: "$2.4M+", icon: TrendingUp },
              { label: "Verified Partners", value: "1,800+", icon: ShieldCheck },
            ].map((metric, index) => (
              <div
                key={metric.label}
                className="bg-white/70 backdrop-blur-md border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4"
              >
                <div className="bg-green-50 p-3 rounded-xl">
                  {React.createElement(metric.icon, { className: "h-6 w-6 text-green-700" })}
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <p className="text-xs text-gray-500 font-medium">{metric.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}

// Dummy small sub-component Leaf since it conflicts with types
function Leaf(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 4c-.5 5-1 6.5-2.1 12.2A7 7 0 0 1 11 20z"></path><path d="M9 11l3 3"></path></svg>
  )
}
