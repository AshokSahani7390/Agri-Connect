"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TrendingDown, Users, FileWarning } from "lucide-react";

const PROBLEMS = [
  {
    title: "The Middleman Trap",
    description: "Farmers often lose up to 40% of their profits to layered intermediaries and hidden commissions.",
    icon: TrendingDown,
    color: "text-red-600 bg-red-50",
  },
  {
    title: "Opaque Supply Chains",
    description: "Buyers struggle to verify crop quality, sources, and logistics, leading to delayed procurement cycles.",
    icon: FileWarning,
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "Disconnected Trade",
    description: "Lack of direct communication channels delays negotiation and closes deals on slow paper logs.",
    icon: Users,
    color: "text-blue-600 bg-blue-50",
  },
];

export function Problem() {
  return (
    <Section className="bg-gray-50/50">
      <Container>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-green-700 tracking-wider uppercase mb-3"
          >
            The Problem Space
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight"
          >
            Traditional Agri-Commerce Is Broken
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROBLEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`p-3 rounded-xl inline-flex mb-5 ${item.color}`}>
                {React.createElement(item.icon, { className: "h-6 w-6" })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
