import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTABanner } from "@/components/layout/CTABanner";
import { FadeIn, FadeInMount } from "@/lib/motion";

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="pricing" />
      <FadeInMount duration={0.45} delay={0}>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
          Dynamic Pricing
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Calculator for services and extras.
        </p>
      </FadeInMount>
      <FadeIn className="mt-8" delay={0.08}>
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-muted-foreground">
          Content coming in Sprint 7.
        </div>
      </FadeIn>
      <CTABanner />
    </div>
  );
}
