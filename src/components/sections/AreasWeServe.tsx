"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { FadeIn, StaggerFadeInView } from "@/lib/motion";

const areas = [
  { name: "Short North", href: "/services/airbnb-turnover-cleaning/short-north" },
  { name: "German Village", href: "/services/airbnb-turnover-cleaning" },
  { name: "Dublin", href: "/services/residential-cleaning" },
  { name: "Westerville", href: "/services/residential-cleaning" },
  { name: "Clintonville", href: "/services/residential-cleaning" },
  { name: "Upper Arlington", href: "/services/residential-cleaning" },
  { name: "Worthington", href: "/services/residential-cleaning" },
  { name: "Downtown Columbus", href: "/services/airbnb-turnover-cleaning" },
];

export function AreasWeServe() {
  return (
    <section className="py-12 lg:py-20 bg-muted/40" id="areas">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
            Areas We Serve
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            Proudly serving Columbus and surrounding neighborhoods.
          </p>
        </FadeIn>
        <StaggerFadeInView
          className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-4"
          staggerDelay={0.05}
        >
          {areas.map((area) => (
            <Link
              key={area.name}
              href={area.href}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-primary/20 bg-background/80 px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all hover:border-primary hover:bg-primary/10 hover:shadow-md"
            >
              <MapPin className="h-4 w-4 text-primary" />
              {area.name}
            </Link>
          ))}
        </StaggerFadeInView>
      </div>
    </section>
  );
}
