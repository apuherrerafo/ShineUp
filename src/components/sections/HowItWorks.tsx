"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerSlideUp } from "@/lib/motion";

const steps = [
  {
    number: "01",
    title: "Request Access",
    description: "Define your space and trigger the cleaning via our streamlined portal.",
    image: "https://images.unsplash.com/photo-1581578731117-104f2a417954?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Person booking cleaning service online",
  },
  {
    number: "02",
    title: "Verification & Shine",
    description: "Our vetted team executes with obsessive attention to detail.",
    image: "https://images.unsplash.com/photo-1556020685-ae41abfc9365?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Professional cleaning team at work",
  },
  {
    number: "03",
    title: "Satisfaction Guaranteed",
    description: "Experience a reset environment. We re-clean if you're not 100% happy.",
    image: "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Clean, spotless home interior",
  },
];

export function HowItWorks() {
  return (
    <section className="relative bg-muted/30 py-12 lg:py-20" id="how-it-works">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent -z-10 hidden lg:block" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="font-display text-3xl font-bold text-foreground tracking-tight mb-6 lg:text-5xl">
            How It Works
          </h2>
          <p className="text-primary/50 font-bold uppercase tracking-[0.3em] text-[10px]">
            Simple 3-Step Process
          </p>
        </div>
        <StaggerSlideUp className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16" staggerDelay={0.1}>
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative group ${i === 1 ? "pt-12 lg:mt-12 lg:pt-0" : ""}`}
            >
              {i === 1 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:-top-12 lg:top-auto glass-panel py-2 px-4 rounded-full flex items-center gap-2 z-20 whitespace-nowrap">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse shrink-0" />
                  <span className="text-[10px] font-black text-primary uppercase">Trusted by Columbus</span>
                </div>
              )}
              <div
                className={`glass-panel p-6 pb-8 rounded-2xl transition-transform duration-500 bg-white/60 ${
                  i === 0 ? "-rotate-2 group-hover:rotate-0" : i === 1 ? "rotate-2 group-hover:rotate-0" : "-rotate-1 group-hover:rotate-0"
                }`}
              >
                <div className="aspect-square rounded-xl mb-6 overflow-hidden relative">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground w-9 h-9 rounded-full flex items-center justify-center font-black text-sm">
                    {step.number}
                  </div>
                </div>
                <div className="px-2 text-center">
                  <span className="text-xl font-black text-primary block mb-4">{step.title}</span>
                  <p className="text-sm text-primary/50 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </StaggerSlideUp>
        <FadeIn className="mt-12 text-center">
          <Button size="lg" className="min-h-[48px] rounded-full bg-primary text-primary-foreground font-black shadow-lg hover:bg-primary/90 transition-all" asChild>
            <Link href="/booking">Book Your Cleaning</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
