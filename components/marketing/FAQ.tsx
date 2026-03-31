"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const FAQS = [
  {
    question: "How does the Farmer verification process work?",
    answer: "Our admins review standard locally loaded profile identification context, validating land title metrics logs to safeguard buyers against fraudulent listings buffers safely.",
  },
  {
    question: "Are there any hidden commissions on Free Plan trade loops?",
    answer: "No, Free Plan operations allow zero-middleman connects securely setup. Verified profiles do NOT owe operational commissions thresholds.",
  },
  {
    question: "How do AI Demand Analytics pricing insights derive calculations?",
    answer: "Aggregating historical cached mandi thresholds and region locks weights variables determine best range triggers setup transparently.",
  },
];

export function FAQ() {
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
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-100">
                <AccordionTrigger className="text-left font-bold text-gray-900 py-4 hover:text-green-700 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </Section>
  );
}
