"use client";

import { useEffect } from "react";
import { HeroAR } from "@/components/sections/HeroAR";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyShineUP } from "@/components/sections/WhyShineUP";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrustSection } from "@/components/sections/TrustSection";
import { AreasWeServe } from "@/components/sections/AreasWeServe";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#booking") {
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <HeroAR />
      <ServicesSection />
      <WhyShineUP />
      <HowItWorks />
      <TrustSection />
      <AreasWeServe />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
