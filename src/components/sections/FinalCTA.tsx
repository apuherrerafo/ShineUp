"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { FadeIn } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section className="section-cta-gradient py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold tracking-tight text-primary-foreground lg:text-5xl">
            Ready for a Spotless Home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/90 lg:text-lg">
            Book your cleaning today. Same-day and next-day slots often available.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Button size="lg" className="w-full min-h-[48px] max-w-sm rounded-xl bg-primary-foreground px-8 font-bold text-primary hover:bg-primary-foreground/90 sm:w-auto" asChild>
              <Link href="/booking">Book Your Cleaning Today</Link>
            </Button>
            <a
              href="tel:+16145551234"
              className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/20 sm:w-auto"
            >
              <Phone className="h-5 w-5 shrink-0" />
              (614) 555-1234
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
