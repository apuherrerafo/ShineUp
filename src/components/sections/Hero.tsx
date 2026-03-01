"use client";

import Link from "next/link";
import { Star, Check, ArrowRight } from "lucide-react";
import { BookingWidget } from "@/components/sections/BookingWidget";
import { Button } from "@/components/ui/button";
import { FadeInMount, StaggerFadeIn } from "@/lib/motion";

const TRUST_ITEMS = [
  "Licensed & Insured",
  "5-Star Rated",
  "Same-Day Available",
];

export function Hero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden py-12 lg:py-20">
      {/* Ambient teal glow — behind content */}
      <div className="glow-ambient -left-40 -top-40 lg:left-1/4 lg:top-1/4" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 items-start lg:grid-cols-12 lg:gap-x-12">
          {/* Left col — overline, headline, subtitle, CTAs, trust, booking widget */}
          <div className="lg:col-span-7">
            <StaggerFadeIn className="flex flex-wrap gap-3 mb-6" staggerDelay={0.05} duration={0.4}>
              <span className="pill-lime">
                COLUMBUS, OHIO
              </span>
            </StaggerFadeIn>

            <FadeInMount duration={0.5} delay={0}>
              <h1 className="font-display text-5xl font-bold leading-[1.1] tracking-tight text-foreground mb-6 lg:text-8xl lg:leading-[1.05]">
                Columbus&apos;s <br />
                <span className="text-primary">#1 Cleaning</span> <br />
                Service.
              </h1>
            </FadeInMount>

            <FadeInMount duration={0.45} delay={0.06}>
              <p className="text-base text-foreground/90 max-w-xl mb-8 lg:text-lg">
                Airbnb turnovers, deep cleaning, and residential service — booked in 60 seconds.
              </p>
            </FadeInMount>

            <FadeInMount duration={0.4} delay={0.1} className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-4 mb-10">
              <Button size="lg" className="btn-primary min-h-[48px] w-full sm:w-auto rounded-xl px-8 font-bold gap-2" asChild>
                <Link href="/booking">
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="min-h-[48px] w-full sm:w-auto rounded-xl border-2 font-bold text-primary border-primary bg-transparent hover:bg-primary hover:text-primary-foreground" asChild>
                <Link href="/#how-it-works">See How It Works</Link>
              </Button>
            </FadeInMount>

            <FadeInMount duration={0.4} delay={0.14} className="flex flex-wrap items-center gap-4 text-sm text-foreground/80 mb-10">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  {item}
                </span>
              ))}
            </FadeInMount>

            {/* Booking widget — floating, elevated, glow */}
            <FadeInMount duration={0.5} delay={0.2} className="glow-teal rounded-2xl">
              <div className="glass-panel p-6 rounded-2xl relative overflow-visible lg:p-8">
                <div className="absolute top-0 right-0 z-10 p-4">
                  <span className="pill-teal flex items-center gap-1.5 text-xs font-bold whitespace-nowrap">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    Live availability
                  </span>
                </div>
                <div className="pt-10 lg:pt-11">
                  <BookingWidget embedded />
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-9 h-9 rounded-full border-2 border-[hsl(var(--card))] bg-muted shrink-0" />
                      ))}
                    </div>
                    <div className="flex items-center justify-center w-9 h-9 rounded-full border-2 border-[hsl(var(--card))] bg-primary text-[10px] font-black text-primary-foreground shrink-0">
                      +4.2k
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-foreground/70 min-w-0">
                    Trusted by 4,200+ households in Columbus
                  </p>
                </div>
              </div>
            </FadeInMount>
          </div>

          {/* Right col — video + floating testimonial card */}
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-0 lg:mt-16">
            <FadeInMount duration={0.6} delay={0.15} className="float-card-right absolute right-0 top-0 z-[1] h-[min(240px,28vh)] w-full max-w-[95%] lg:max-w-[340px]">
              <div
                className="h-full w-full rounded-3xl overflow-hidden"
                style={{
                  maskImage: "linear-gradient(to left, black 55%, transparent 100%), linear-gradient(to top, black 40%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to left, black 55%, transparent 100%), linear-gradient(to top, black 40%, transparent 100%)",
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }}
              >
                <video
                  src="/videos/hero-cleaning.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover object-left rounded-3xl"
                  aria-label="ShineUP professional cleaning"
                />
              </div>
            </FadeInMount>

            <FadeInMount duration={0.5} delay={0.25} className="mt-8 lg:mt-20 w-full max-w-md mx-auto lg:mx-0 lg:max-w-none float-card">
              <div className="card-shineup p-6 rounded-2xl relative z-10 border-white/10">
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 italic leading-relaxed">
                  &ldquo;The transparency and speed is incredible. It feels like the future of home services.&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20" />
                  <span className="text-xs font-bold text-foreground">Alex K. (Dublin)</span>
                </div>
              </div>
            </FadeInMount>
          </div>
        </div>
      </div>
    </section>
  );
}
