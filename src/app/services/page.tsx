import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, Home, Sparkles, Box, HardHat } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTABanner } from "@/components/layout/CTABanner";
import { Button } from "@/components/ui/button";
import { FadeIn, FadeInMount, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Cleaning Services in Columbus, OH | ShineUP",
  description:
    "Professional cleaning services in Columbus, OH: Airbnb turnover, residential, deep cleaning, move-in/out, post-construction. Book online.",
};

const services = [
  {
    title: "Airbnb Turnover Cleaning",
    description: "Guest-ready turnovers in 2–4 hours. Keep your Superhost status.",
    icon: BedDouble,
    href: "/services/airbnb-turnover-cleaning",
  },
  {
    title: "Residential Cleaning",
    description: "Weekly or bi-weekly maintenance for a consistently clean home.",
    icon: Home,
    href: "/services/residential-cleaning",
  },
  {
    title: "Deep Cleaning",
    description: "Every corner, every surface. One-time or seasonal.",
    icon: Sparkles,
    href: "/services/deep-cleaning",
  },
  {
    title: "Move In / Move Out",
    description: "Get your deposit back or start fresh in your new place.",
    icon: Box,
    href: "/services/move-in-move-out-cleaning",
  },
  {
    title: "Post-Construction Cleaning",
    description: "From dusty to done. Professional post-build cleanup.",
    icon: HardHat,
    href: "/services/post-construction-cleaning",
  },
];

export default function ServicesHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services" />
      <FadeInMount duration={0.45} delay={0}>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
          Cleaning Services in Columbus, OH
        </h1>
        <p className="mt-4 text-base text-muted-foreground lg:text-lg">
          From vacation rentals to forever homes, we have a specialized cleaning package for your needs.
        </p>
      </FadeInMount>

      <StaggerSlideUp className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3" staggerDelay={0.08}>
        {services.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className="card-shineup group flex flex-col p-4 lg:p-6"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <service.icon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-foreground group-hover:text-primary">
              {service.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
              {service.description}
            </p>
            <span className="mt-4 text-sm font-semibold text-primary">
              Learn more →
            </span>
          </Link>
        ))}
      </StaggerSlideUp>

      <FadeIn className="mt-12 lg:mt-16">
        <section className="section-navy rounded-2xl px-4 py-12 text-center lg:px-8">
          <h2 className="text-2xl font-bold text-white lg:text-4xl">
            Not sure which service you need?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-white/85">
            Tell us about your space and we&apos;ll recommend the right clean.
          </p>
          <Button size="lg" className="btn-shineup mt-6 w-full rounded-full lg:w-auto" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </section>
      </FadeIn>

      <CTABanner />
    </div>
  );
}
