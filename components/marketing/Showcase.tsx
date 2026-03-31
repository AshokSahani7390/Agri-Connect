"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Sparkles, LineChart, MessageSquareCode, BadgeCheck } from "lucide-react";

const FEATURES = [
  {
    title: "Verified Crop Listings",
    description: "Build trust with batch weights, images, expectations thresholds setup accurately.",
    icon: BadgeCheck,
  },
  {
    title: "AI Demand insights",
    description: "Unlock heatmaps based on region locks determining optimal price suggestions variables safely.",
    icon: LineChart,
  },
  {
    title: "Direct Inquiry Pipeline",
    description: "Manage multiple buyer leads seamlessly in structured operational logs transparently.",
    icon: MessageSquareCode,
  },
  {
    title: "AI Crop Doctor",
    description: "Instantly detect crop diseases with Gemini Vision analysis for real-time tissue metrics flawlessly.",
    icon: Sparkles,
  },
];

export function Showcase() {
  return (
    <Section className="bg-gradient-to-b from-white to-green-50/30">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-green-700 tracking-wider uppercase mb-3"
            >
              Premium SaaS Dashboard
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight mb-6"
            >
              Everything you need <br />
              To manage direct trade
            </motion.h2>

            <div className="space-y-6">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="p-2.5 rounded-xl bg-green-50 border border-green-100 flex-shrink-0">
                    {React.createElement(feature.icon, { className: "h-5 w-5 text-green-700" })}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white border border-gray-100 rounded-3xl shadow-xl p-6 relative overflow-hidden flex items-center justify-center min-h-[400px]"
          >
            {/* Visual placeholder of floating cards simulating dashboard layouts */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-white to-white z-0" />
            
            <div className="relative z-10 w-full space-y-4">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-800 font-bold">R</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Ramesh K.</p>
                    <p className="text-xs text-gray-500">Tomato Listing: 500Kg</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-50 rounded-full text-xs font-semibold text-green-800 border border-green-100/50">
                  Verified
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between ml-8 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700">📈</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Price Trend</p>
                    <p className="text-xs text-gray-500">Wheat: +12% this week</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-green-50 flex items-center space-x-1 rounded text-green-700 font-bold text-xs">
                  <span>▲</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-md flex items-center justify-between transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">M</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Inquiry Received</p>
                    <p className="text-xs text-gray-500">Global Exports Ltd.</p>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-green-700 hover:bg-green-800 text-white rounded-lg text-xs font-semibold">
                  Reply
                </button>
              </div>

              {/* Added Crop Doctor Visual */}
              <div className="bg-white p-4 rounded-xl border border-red-100 shadow-xl flex items-center justify-between transform rotate-2 hover:rotate-0 transition-all duration-300 ml-4 border-l-4 border-l-red-500">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center text-red-700">🔬</div>
                  <div>
                     <p className="text-sm font-bold text-red-900 leading-tight">Diagnosis Ready</p>
                     <p className="text-[10px] text-red-600 font-semibold tracking-wide uppercase mt-0.5">Tomato Late Blight Detected</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-red-100 rounded text-red-800 font-bold text-[10px] uppercase tracking-tighter">
                   High Urgency
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
