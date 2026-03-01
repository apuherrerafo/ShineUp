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
import { ShieldCheck, Star, Clock, Calendar, ClipboardCheck, Key, BadgeDollarSign } from "lucide-react";
import { FadeIn, FadeInMount, SlideUp, StaggerFadeInView, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Move-In / Move-Out Cleaning in Columbus, OH | ShineUP",
  description:
    "Move-in and move-out cleaning in Columbus, OH. Get your deposit back or start fresh. Landlord checklist compliance. Short North, German Village, Dublin & more.",
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=987&auto=format&fit=crop";

const INCLUDED_ITEMS = [
  {
    title: "Kitchen",
    body: "Inside cabinets, appliances, under sink. All surfaces sanitized.",
  },
  {
    title: "Bathroom",
    body: "Deep sanitize, grout cleaning. Mirrors, fixtures, and floors.",
  },
  {
    title: "Walls, Baseboards & Trim",
    body: "Wipe-down of walls and trim. Baseboards cleaned throughout.",
  },
  {
    title: "Windows & Tracks",
    body: "Interior windows and tracks cleaned. Exterior on request.",
  },
  {
    title: "Closets & Storage",
    body: "Empty closets and storage areas cleaned and dusted.",
  },
  {
    title: "Floor Treatment",
    body: "Vacuum and mop all floors. Carpet cleaning available as add-on.",
  },
];

const PROCESS_STEPS = [
  {
    icon: Calendar,
    title: "Book Before Your Move Date",
    description: "Schedule for the day before lease end or the day you get keys. We’ll lock in your slot.",
  },
  {
    icon: ClipboardCheck,
    title: "We Deep Clean Empty Spaces",
    description: "We work best in empty units. All rooms get our full move-in/out checklist.",
  },
  {
    icon: Key,
    title: "Landlord-Ready or Move-In Fresh",
    description: "Meet landlord checklist requirements or walk into a spotless new place.",
  },
  {
    icon: BadgeDollarSign,
    title: "Deposit Secured",
    description: "A thorough clean helps you get your full deposit back or pass inspection.",
  },
];

const AREAS = [
  "Short North",
  "German Village",
  "Dublin",
  "Westerville",
  "Clintonville",
  "Columbus",
];

const FAQS = [
  {
    q: "Can you clean the day before my lease ends?",
    a: "Yes. We recommend booking for the day after you’ve moved out so we can clean the empty unit. Same-day or next-day is often available.",
  },
  {
    q: "Do you work with property managers?",
    a: "Yes. We can follow landlord checklists and provide documentation. Ask about property manager pricing for multiple units.",
  },
  {
    q: "What’s the difference between move-in and move-out cleaning?",
    a: "Same deep clean standard. Move-out is for getting your deposit back; move-in is for cleaning the new place before you unpack. We do both.",
  },
  {
    q: "What if my landlord has a specific checklist?",
    a: "Share it with us when you book. We’ll follow it and check off items so you’re inspection-ready.",
  },
];

export default function MoveInOutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/move-in-move-out-cleaning" />

      <section className="mb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInMount duration={0.5} delay={0}>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
              Move-In / Move-Out Cleaning in Columbus, OH
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Get Your Deposit Back. Start Fresh in Your New Place.
            </p>
            <div className="mt-6">
              <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
                <Link href="/booking">Book Your Clean Now</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Insured & Bonded
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> 48-Hour Booking
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" /> Landlord-Ready
              </span>
            </div>
          </FadeInMount>
          <SlideUp className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl" delay={0.1}>
            <Image
              src={HERO_IMAGE}
              alt="Empty clean room ready for move-in"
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
          Full deep clean for empty units. Add-ons available.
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
                <td className="px-6 py-4">Studio</td>
                <td className="px-6 py-4 font-semibold">$149</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">1 Bedroom</td>
                <td className="px-6 py-4 font-semibold">$199</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">2 Bedrooms</td>
                <td className="px-6 py-4 font-semibold">$279</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">3 Bedrooms</td>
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
            Why ShineUP for Move-In / Move-Out
          </h2>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.08}>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Landlord Checklist Compliance</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your landlord’s checklist. We’ll follow it so you pass inspection.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">48-Hour Booking</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Need a last-minute clean? We often have next-day or same-week availability.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Property Manager Pricing</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Managing multiple units? Ask us about volume and recurring pricing.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Empty-Space Specialists</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We’re efficient in empty units. No furniture to work around—every surface gets attention.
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
          Book Your Move-In or Move-Out Clean in Columbus
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-white/85">
          Get your deposit back or start fresh. We’re here to help.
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
