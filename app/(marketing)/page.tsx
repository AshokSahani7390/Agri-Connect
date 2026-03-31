import { Hero } from "@/components/marketing/Hero";
import { Trust } from "@/components/marketing/Trust";
import { Problem } from "@/components/marketing/Problem";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Showcase } from "@/components/marketing/Showcase";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FAQ } from "@/components/marketing/FAQ";
import { CTA } from "@/components/marketing/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Problem />
      <HowItWorks />
      <Showcase />
      <PricingSection />
      <FAQ />
      <CTA />
    </>
  );
}
