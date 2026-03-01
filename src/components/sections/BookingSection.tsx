"use client";

import { FadeIn } from "@/lib/motion";
import { BookingWidget } from "@/components/sections/BookingWidget";

export function BookingSection() {
  return (
    <section
      id="booking"
      className="scroll-mt-20 bg-background py-12 lg:py-16"
      aria-label="Book your cleaning"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Book your clean
          </h2>
          <p className="mt-3 text-base text-muted-foreground lg:text-lg">
            Choose service, area, and date. We&apos;ll confirm availability in minutes.
          </p>
        </FadeIn>
        <FadeIn delay={0.08} className="mt-10">
          <div className="glow-teal rounded-2xl p-6 lg:p-8">
            <div className="glass-panel rounded-2xl p-5 lg:p-6">
              <BookingWidget embedded onConfirmStay />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
