"use client";

import { Users, Clock, MessageSquare, Sliders, CheckCircle2 } from "lucide-react";
import { FadeIn, StaggerSlideUp } from "@/lib/motion";

const items = [
  {
    icon: Users,
    title: "Professional & Trained Team",
    description: "Our cleaning team is professional, trained, and ready to meet your standards every time.",
  },
  {
    icon: Clock,
    title: "Reliable & Punctual",
    description: "We stick to your schedule. Reliable booking and punctual service so you can plan with confidence.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description: "Updates and clear communication from booking to completion. You're never left wondering.",
  },
  {
    icon: Sliders,
    title: "Flexible Options",
    description: "Routine, one-time, or customized—we tailor our service options to match your needs.",
  },
  {
    icon: CheckCircle2,
    title: "Attention to Detail",
    description: "Every visit is thorough. We pay attention to the details that make your space shine.",
  },
];

export function WhyShineUP() {
  return (
    <section className="theme-light bg-background py-12 lg:py-20" aria-label="Why choose Shine Up">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
            Why Choose Shine Up
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            Our goal is simple: deliver consistent, high quality cleaning you can trust every time.
          </p>
        </FadeIn>
        <StaggerSlideUp
          className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:gap-6 xl:gap-6"
          staggerDelay={0.08}
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="card-shineup-light flex h-full min-h-[240px] flex-col items-center rounded-2xl p-6 text-center lg:p-8"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground lg:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </StaggerSlideUp>
      </div>
    </section>
  );
}
