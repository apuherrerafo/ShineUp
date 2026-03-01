"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerSlideUp } from "@/lib/motion";

const testimonials = [
  {
    name: "Sarah J.",
    role: "German Village • 48 Cleans",
    quote: "The most transparent cleaning experience I've had in 5 years of hosting.",
    rating: "5.0",
    borderColor: "border-l-primary",
    translate: "translate-x-1",
  },
  {
    name: "Mark T.",
    role: "Dublin • 12 Cleans",
    quote: "Deep clean was exceptional. The scheduling and follow-up work like magic.",
    rating: "4.9",
    borderColor: "border-l-secondary",
    translate: "-translate-x-1",
  },
];

export function TrustSection() {
  return (
    <section className="bg-background py-12 lg:py-20" id="trust">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="glass-panel rounded-[3rem] p-8 md:p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
            <div className="min-w-0">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest mb-8">
                Proof of Cleanliness
              </span>
              <h2 className="font-display text-4xl font-bold text-foreground leading-none tracking-tighter mb-8 lg:text-6xl">
                Built on{" "}
                <span className="text-primary">Collective Trust.</span>
              </h2>
              <p className="text-lg text-primary/60 mb-10 leading-relaxed">
                We aren&apos;t just cleaners; we are your partners in property care. Every review matters. Only the highest-rated professionals stay on the platform.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-black text-primary mb-1">99.8%</div>
                  <div className="text-xs font-bold text-primary/50 uppercase tracking-widest">Satisfaction</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-1">12k+</div>
                  <div className="text-xs font-bold text-primary/50 uppercase tracking-widest">Cleans Done</div>
                </div>
              </div>
              <div className="mt-10">
                <Button size="lg" className="btn-primary min-h-[48px]" asChild>
                  <Link href="/about">Meet Our Team</Link>
                </Button>
              </div>
            </div>
            <div className="space-y-4 min-w-0 overflow-x-hidden">
              <StaggerSlideUp staggerDelay={0.08}>
                {testimonials.map((t) => (
                  <div
                    key={t.name}
                    className={`glass-panel p-6 rounded-2xl border-l-4 ${t.borderColor} ${t.translate}`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-muted" />
                      <div>
                        <h4 className="font-bold text-primary">{t.name}</h4>
                        <p className="text-[10px] text-primary/55 uppercase font-black">{t.role}</p>
                      </div>
                      <div
                        className={`ml-auto text-xs font-bold px-2 py-1 rounded ${
                          t.rating === "5.0" ? "bg-teal-50 text-teal-600" : "bg-indigo-50 text-indigo-600"
                        }`}
                      >
                        {t.rating} ★
                      </div>
                    </div>
                    <p className="text-sm text-primary/70 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                ))}
              </StaggerSlideUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
