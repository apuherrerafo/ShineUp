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
import { ShieldCheck, Star, Clock, ClipboardCheck, Users } from "lucide-react";
import { FadeIn, FadeInMount, SlideUp, StaggerFadeInView, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Deep Cleaning in Columbus, OH | ShineUP",
  description:
    "Professional deep cleaning in Columbus, OH. Every corner, every surface. One-time or seasonal. Dublin, Westerville, Upper Arlington & more. Book online.",
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581578731117-104f2a417954?q=80&w=1000&auto=format&fit=crop";

const INCLUDED_ITEMS = [
  {
    title: "Kitchen",
    body: "Inside oven, behind fridge, grout and backsplash deep clean. Cabinet fronts and counters.",
  },
  {
    title: "Bathroom",
    body: "Tile scrub, grout whitening, exhaust fan cleaning. Full sanitize of all surfaces.",
  },
  {
    title: "Bedrooms",
    body: "Baseboards, ceiling fans, window tracks. Under furniture and dust in high corners.",
  },
  {
    title: "Living Areas",
    body: "Light fixtures, vents, door frames. Detailed dusting and floor care.",
  },
];

const PROCESS_STEPS = [
  {
    icon: ClipboardCheck,
    title: "Tell Us About Your Home",
    description: "Bedrooms, bathrooms, and any special areas. We’ll give you an accurate quote.",
  },
  {
    icon: Users,
    title: "We Send a Team",
    description: "Our trained crew arrives with the right equipment and products.",
  },
  {
    icon: Clock,
    title: "4–8 Hour Deep Clean",
    description: "We work through our checklist so nothing is missed.",
  },
  {
    icon: ShieldCheck,
    title: "Walk-Through Inspection",
    description: "You can do a final walk-through with us. We’ll touch up anything you spot.",
  },
];

const AREAS = [
  "Dublin",
  "Westerville",
  "Upper Arlington",
  "Clintonville",
  "Worthington",
  "Columbus",
];

const FAQS = [
  {
    q: "How long does a deep clean take?",
    a: "Typically 4–8 hours depending on size and condition. We’ll give you an estimate when you book.",
  },
  {
    q: "How is this different from regular cleaning?",
    a: "Deep cleaning targets build-up, grout, inside appliances, baseboards, and areas that don’t get hit in a routine clean. It’s a top-to-bottom reset.",
  },
  {
    q: "Should I be home?",
    a: "You don’t have to be. Many clients leave us a key or use a lockbox. We’re insured and background-checked.",
  },
  {
    q: "How often should I deep clean?",
    a: "We recommend at least once or twice a year, or before/after big events, moves, or seasonal changes.",
  },
  {
    q: "What products do you use?",
    a: "We use effective, eco-friendly options where possible. Tell us if you have allergies or prefer specific products.",
  },
];

export default function DeepCleaningPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/deep-cleaning" />

      <section className="mb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInMount duration={0.5} delay={0}>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
              Deep Cleaning in Columbus, OH
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Every Corner, Every Surface. One-Time or Seasonal Deep Clean.
            </p>
            <div className="mt-6">
              <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
                <Link href="/booking">Book Your Deep Clean Now</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Insured & Bonded
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> 4–8 Hour Service
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" /> 5-Star Standard
              </span>
            </div>
          </FadeInMount>
          <SlideUp className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl" delay={0.1}>
            <Image
              src={HERO_IMAGE}
              alt="Deep cleaning detail - sparkling surfaces"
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
            What&apos;s Included
          </h2>
          <p className="mt-2 text-muted-foreground">
            Room-by-room deep clean checklist.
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
          By bedroom and bathroom count. We’ll confirm after a few details.
        </p>
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 font-semibold text-foreground">Property</th>
                <th className="px-6 py-4 font-semibold text-foreground">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="px-6 py-4">1BR / 1BA</td>
                <td className="px-6 py-4 font-semibold">$199</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">2BR / 2BA</td>
                <td className="px-6 py-4 font-semibold">$279</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">3BR / 2BA</td>
                <td className="px-6 py-4 font-semibold">$359</td>
              </tr>
              <tr>
                <td className="px-6 py-4">4BR+</td>
                <td className="px-6 py-4 font-semibold">Custom quote</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Button className="btn-shineup mt-6 w-full rounded-full lg:w-auto" asChild>
          <Link href="/booking">Get Exact Price & Book</Link>
        </Button>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Why ShineUP for Deep Cleaning
          </h2>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.08}>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Room-by-Room Checklist</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              No guessing—we follow a detailed checklist so every area is covered.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Eco-Friendly Products</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We use effective, eco-friendly options where possible. Safe for kids and pets.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Seasonal Scheduling</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Book once or set up a seasonal deep clean. We’ll remind you when it’s time.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Move-In Ready Finish</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Perfect before a move-in or after a move-out. Landlord-inspection ready.
            </p>
          </div>
          </StaggerSlideUp>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Areas We Serve for Deep Cleaning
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
          Book Your Deep Clean in Columbus
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-white/85">
          One-time or seasonal. We’ll leave every corner spotless.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 lg:flex-row">
          <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
            <Link href="/booking">Book Now</Link>
          </Button>
          <a href="tel:+16145551234" className="text-white/90 underline hover:text-white">
            (614) 555-1234
          </a>
        </div>
        </section>
      </FadeIn>

      <CTABanner />
    </div>
  );
}
