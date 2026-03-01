"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowUpRight, HardHat, Key, Sparkles, Construction } from "lucide-react";
import { FadeIn, StaggerSlideUp } from "@/lib/motion";

const services = [
  {
    title: "Post-Construction",
    description:
      "Heavy-duty dust extraction and site clearing. For newly built or renovated spaces requiring precision.",
    icon: Construction,
    href: "/services/post-construction-cleaning",
    tag: "Enterprise Ready",
    tagClass: "text-teal-700 bg-teal-50 border-teal-200",
  },
  {
    title: "Short-Term Rental",
    description:
      "Synchronized turnovers with attention to detail. Built for Columbus superhosts.",
    icon: Key,
    href: "/services/airbnb-turnover-cleaning",
    tag: "Efficiency Focus",
    tagClass: "text-primary bg-primary/5 border-primary/20",
  },
  {
    title: "Deep Clean",
    description:
      "Total sterilization including vents and baseboards. Recommended every 90 days.",
    icon: Sparkles,
    href: "/services/deep-cleaning",
    tag: "Intensive Care",
    tagClass: "text-teal-700 bg-primary/10 border-primary/20",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-background py-12 lg:py-20" id="services">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header — separación clara del grid de cards */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 lg:mb-16">
          <div className="max-w-2xl space-y-4">
            <span className="pill-teal text-xs">
              Our Services
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
              Cleaning Tailored to You
            </h2>
            <p className="text-base text-muted-foreground lg:text-lg">
              From vacation rentals to forever homes, we have a specialized cleaning package for your needs.
            </p>
          </div>
          <Button size="lg" variant="outline" className="btn-outline shrink-0" asChild>
            <Link href="/services">All Services</Link>
          </Button>
        </header>

        {/* Cards — Card de shadcn, fondo sólido, sin blur ni gradientes superpuestos */}
        <StaggerSlideUp
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {services.map((service) => (
            <Link key={service.href} href={service.href} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl">
              <Card className="card-shineup h-full overflow-hidden border-white/10 bg-card text-card-foreground transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(46,196,182,0.1)]">
                <CardContent className="p-6 pb-4">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter className="flex items-center justify-between gap-4 border-t border-border/60 px-6 py-4">
                  <span
                    className={`rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${service.tagClass}`}
                  >
                    {service.tag}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </StaggerSlideUp>

        <FadeIn className="mt-10 flex justify-center">
          <Button size="lg" variant="outline" className="min-h-[48px] rounded-full font-semibold" asChild>
            <Link href="/services/post-construction-cleaning" className="inline-flex items-center gap-2">
              <HardHat className="h-4 w-4 shrink-0" />
              Post-Construction & More
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
