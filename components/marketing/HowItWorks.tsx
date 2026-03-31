"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "List & Verify",
    description: "Farmers upload verified crops with pricing ranges, moisture triggers and image buffers locks.",
    role: "Farmer Flow",
  },
  {
    step: "02",
    title: "Discover & Filter",
    description: "Buyers use index alerts and regional locks to secure direct sources with direct inquiry pipelines.",
    role: "Buyer Flow",
  },
  {
    step: "03",
    title: "Negotiate & Close",
    description: "Connect instantly to log secure terms, locking in transparent direct payments safely.",
    role: "Handshake Flow",
  },
];

export function HowItWorks() {
  return (
    <Section className="bg-white">
      <Container>
        <div className="max-w-xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-green-700 tracking-wider uppercase mb-3"
          >
            How it works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900"
          >
            From Harvest To Buyer In 3 Steps
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {STEPS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-50 text-green-700 font-black text-xl mb-6 border border-green-100/50 shadow-sm group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                {item.step}
              </div>
              
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-3">
                <CheckCircle2 className="h-3.5 w-3.5 text-green-700" />
                <span className="text-xs font-semibold text-gray-600">{item.role}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
