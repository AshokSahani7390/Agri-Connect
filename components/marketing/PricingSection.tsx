"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const PLANS = [
  {
    name: "Free Plan",
    price: "0",
    description: "Essential tools to list and browse safely.",
    features: [
      "Basic Profile Verification",
      "Up to 3 Active Crop Listings",
      "Standard Buyer Discovery",
      "Direct Inquiry Logs pipeline",
    ],
    cta: "Get Started",
    variant: "outline",
  },
  {
    name: "Pro Farmer",
    price: "499",
    description: "Maximize list visibility loads with boosting indexes setup.",
    features: [
      "Everything in Free, plus:",
      "Boosted Listings placements",
      "Analytics dashboards variables sets",
      "Price Trend suggested hints",
      "Priority WhatsApp priority alerts Support",
    ],
    cta: "Upgrade Support",
    variant: "default",
    featured: true,
  },
  {
    name: "Pro Buyer",
    price: "899",
    description: "Advanced pipelines to get direct batch volumes triggers.",
    features: [
      "Bulk inquiry monitors direct connects",
      "Lead priority placements dashboards",
      "Saved Alert configurations locks",
      "Full premium analytics indexing supports",
    ],
    cta: "Upgrade Support",
    variant: "outline",
  },
];

export function PricingSection() {
  return (
    <Section className="bg-gray-50/50">
      <Container>
        <div className="max-w-xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-green-700 tracking-wider uppercase mb-3"
          >
            Pricing Deck
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900"
          >
            Transparent SaaS Subscriptions
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Card className={`relative h-full flex flex-col overflow-visible ${plan.featured ? "border-green-600 shadow-md ring-1 ring-green-600/10" : "border-gray-100"}`}>
                {plan.featured && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-green-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                
                <CardHeader className="p-6">
                  <CardTitle className="text-xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-500 mt-1">{plan.description}</CardDescription>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-3xl font-extrabold text-gray-900">₹{plan.price}</span>
                    {plan.price !== "0" && <span className="text-sm text-gray-500 ml-1">/mo</span>}
                  </div>
                </CardHeader>

                <CardContent className="p-6 flex-grow flex flex-col">
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm text-gray-600">
                        <Check className="h-4 w-4 text-green-700 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant={plan.variant as any} 
                    className={`w-full ${plan.featured ? "bg-green-700 hover:bg-green-800 text-white" : ""}`}
                    asChild
                  >
                    <Link href="/sign-up">{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
