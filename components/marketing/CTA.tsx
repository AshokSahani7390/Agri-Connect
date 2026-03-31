"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA() {
  return (
    <Section className="bg-white pb-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-green-800 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden shadow-xl"
        >
          {/* Subtle bg overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 z-0 opacity-90" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Ready To Upgrade Your <br />
              Agri-Commerce Operations?
            </h2>
            <p className="text-green-50 text-base md:text-lg max-w-md mx-auto leading-relaxed">
              Join thousands of verified farmers and bulk buyers securely trading direct sources thresholds setups safely.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <Button size="lg" className="bg-white text-green-900 hover:bg-green-50 px-8 h-12 text-base font-bold shadow-md" asChild>
                <Link href="/sign-up">Start Free Trial</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 px-8 h-12 text-base font-bold" asChild>
                <Link href="/contact">Talk to Sales</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
