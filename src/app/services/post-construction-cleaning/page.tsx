import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTABanner } from "@/components/layout/CTABanner";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ShieldCheck, Star, FileText, HardHat, Wind, ClipboardCheck } from "lucide-react";
import { FadeIn, FadeInMount, SlideUp, StaggerFadeInView, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Post-Construction Cleaning in Columbus, OH | ShineUP",
  description:
    "Professional post-construction cleaning in Columbus, OH. From dusty to done. 3-phase cleanup, contractor partnerships. Dublin, Westerville, Hilliard & more.",
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop";

const INCLUDED_ITEMS = [
  {
    title: "Phase 1 — Rough Clean",
    body: "Debris removal, bulk dust, and construction trash. Floors and surfaces cleared.",
  },
  {
    title: "Phase 2 — Detail Clean",
    body: "All surfaces, fixtures, windows, and trim. Dust and residue removed from every nook.",
  },
  {
    title: "Phase 3 — Final Polish",
    body: "Final polish, HVAC vent cleaning, and inspection-ready finish. Ready for handoff.",
  },
];

const PROCESS_STEPS = [
  {
    icon: FileText,
    title: "Send Us Project Details",
    description: "Square footage, type of build or reno. We’ll give you a quote by sq ft.",
  },
  {
    icon: HardHat,
    title: "We Quote by Sq Ft",
    description: "Transparent pricing. Add-ons for paint splatter, window film, or special requests.",
  },
  {
    icon: ClipboardCheck,
    title: "3-Phase Cleanup",
    description: "We follow our proven sequence: rough, detail, final. No shortcuts.",
  },
  {
    icon: Star,
    title: "Final Inspection Walk-Through",
    description: "You or your client can walk through. We’ll touch up anything noted.",
  },
];

const AREAS = [
  "Dublin",
  "Westerville",
  "Short North",
  "Hilliard",
  "Grove City",
  "Columbus",
];

const FAQS = [
  {
    q: "How soon after construction can you clean?",
    a: "Once trades are done and the space is ready for cleaning—no active dust or ongoing work. We can often schedule within the same week.",
  },
  {
    q: "Do you do residential and commercial?",
    a: "Yes. New builds, renovations, and commercial build-outs. We scale by square footage and scope.",
  },
  {
    q: "How long does it take?",
    a: "Depends on square footage and phase. A typical 2000 sq ft residential might be 1–2 days. We’ll estimate when we quote.",
  },
  {
    q: "Can you remove paint splatter?",
    a: "Yes. We have techniques and products for paint splatter on windows, floors, and fixtures. Mention it when you book.",
  },
  {
    q: "Do you work with builders and contractors?",
    a: "Yes. We partner with builders and GCs for repeat work. Ask about contractor pricing.",
  },
];

export default function PostConstructionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/post-construction-cleaning" />

      <section className="mb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInMount duration={0.5} delay={0}>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
              Post-Construction Cleaning in Columbus, OH
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              From Dusty to Done. Professional Post-Build Cleanup.
            </p>
            <div className="mt-6">
              <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
                <Link href="/booking">Get a Quote & Book</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Insured & Bonded
              </span>
              <span className="flex items-center gap-2">
                <Wind className="h-4 w-4 text-primary" /> HVAC Vents Included
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" /> 3-Phase Protocol
              </span>
            </div>
          </FadeInMount>
          <SlideUp className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl" delay={0.1}>
            <Image
              src={HERO_IMAGE}
              alt="Clean space after construction"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </SlideUp>
        </div>
      </section>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            What&apos;s Included — 3 Phases
          </h2>
        <p className="mt-2 text-muted-foreground">
          Our standard post-construction sequence. Custom scope available.
        </p>
        <Accordion type="single" collapsible className="mt-8 w-full">
          {INCLUDED_ITEMS.map((item) => (
            <AccordionItem key={item.title} value={item.title}>
              <AccordionTrigger className="text-left">{item.title}</AccordionTrigger>
              <AccordionContent>{item.body}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Our Process
          </h2>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.1}>
            {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="flex flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
          </StaggerSlideUp>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Pricing
          </h2>
          <p className="mt-2 text-muted-foreground">
            By square footage. Final quote after we know scope and phase.
          </p>
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 font-semibold text-foreground">Square Footage</th>
                <th className="px-6 py-4 font-semibold text-foreground">Starting At</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="px-6 py-4">Up to 1,000 sq ft</td>
                <td className="px-6 py-4 font-semibold">$299</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">1,000 – 2,000 sq ft</td>
                <td className="px-6 py-4 font-semibold">$499</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">2,000 – 3,000 sq ft</td>
                <td className="px-6 py-4 font-semibold">$699</td>
              </tr>
              <tr>
                <td className="px-6 py-4">3,000+ sq ft</td>
                <td className="px-6 py-4 font-semibold">Custom quote</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Button className="btn-shineup mt-6 w-full rounded-full lg:w-auto" asChild>
          <Link href="/booking">Get Your Quote & Book</Link>
        </Button>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Why ShineUP for Post-Construction
          </h2>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.08}>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">3-Phase Protocol</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Rough, detail, and final. We don’t skip steps—your space is truly move-in or handoff ready.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Contractor Partnerships</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We work with builders and GCs. Repeat jobs and volume pricing available.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Same-Week Availability</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Need a quick turnaround? We often have same-week or next-week slots.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">HVAC Vent Cleaning Included</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We clean vents and covers as part of our final phase so dust doesn’t recirculate.
            </p>
          </div>
          </StaggerSlideUp>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Areas We Serve
          </h2>
          <StaggerFadeInView className="mt-8 flex flex-wrap gap-3" staggerDelay={0.05}>
            {AREAS.map((name) => (
              <Link
                key={name}
                href="/booking"
                className="min-h-[44px] rounded-full border-2 border-primary/30 bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/10"
              >
                {name}
              </Link>
            ))}
          </StaggerFadeInView>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Frequently Asked Questions
          </h2>
        <Accordion type="single" collapsible className="mt-8 w-full">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="section-navy rounded-2xl px-8 py-12 text-center md:px-12">
          <h2 className="text-2xl font-bold text-white lg:text-4xl">
            Book Post-Construction Cleaning in Columbus
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-white/85">
            From dusty to done. Get a quote and lock in your date.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 lg:flex-row">
            <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
              <Link href="/booking">Get Quote & Book</Link>
            </Button>
            <a href="tel:+16145551234" className="min-h-[44px] flex items-center text-white/90 underline hover:text-white">
              (614) 555-1234
            </a>
          </div>
        </section>
      </FadeIn>

      <CTABanner />
    </div>
  );
}
