"use client";

import React from "react";
import { Container } from "@/components/ui/container";

const LOGOS = [
  "Mandi Traders", "AgriCorp", "FarmFresh", "GlobalExports", "EcoTrade"
];

export function Trust() {
  return (
    <div className="bg-white border-y border-gray-100 py-12">
      <Container>
        <p className="text-center text-sm font-semibold text-gray-500 tracking-wider uppercase mb-8">
          Trusted by leading agricultural enterprises and thousands of farmers
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60">
          {LOGOS.map((logo) => (
            <div key={logo} className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-400 tracking-tight">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
