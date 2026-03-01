"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/lib/motion";

export function CTABanner() {
  return (
    <FadeIn className="mt-12 rounded-2xl border border-border bg-muted/50 p-6 text-center lg:mt-16 lg:p-8">
      <h2 className="text-2xl font-bold text-foreground lg:text-4xl">
        Ready to Book?
      </h2>
      <p className="mx-auto mt-2 max-w-md text-base text-muted-foreground lg:text-lg">
        Choose your service and time slot. Same-day and next-day often available.
      </p>
      <Button size="lg" className="btn-shineup mt-6 w-full rounded-full lg:w-auto" asChild>
        <Link href="/booking">Book Now</Link>
      </Button>
    </FadeIn>
  );
}
