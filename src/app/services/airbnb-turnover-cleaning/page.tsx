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
import { ShieldCheck, Star, Clock, Calendar, Camera, ClipboardCheck } from "lucide-react";
import { FadeIn, FadeInMount, SlideUp, StaggerFadeInView, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Airbnb Turnover Cleaning in Columbus, OH | ShineUP",
  description:
    "Guest-ready Airbnb turnover cleaning in Columbus, OH. Same-day turnovers, photo reports, calendar sync. Short North, German Village & more. Book online.",
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2069&auto=format&fit=crop";

const INCLUDED_ITEMS = [
  {
    title: "Kitchen",
    body: "Counters wiped, appliances cleaned outside and inside where needed, sink sanitized, floors mopped.",
  },
  {
    title: "Bathrooms",
    body: "Full sanitize of toilet, tub/shower, and sink. Mirrors and fixtures polished. Floors cleaned.",
  },
  {
    title: "Bedrooms",
    body: "Fresh linens (if provided), dusting, under-bed check. Beds made to hotel standard.",
  },
  {
    title: "Living Areas",
    body: "Staging restored, pillows fluffed, decor straightened. Surfaces dusted and vacuumed.",
  },
  {
    title: "Final Touches",
    body: "Trash removed, restock check, and photo confirmation report sent to you.",
  },
];

const PROCESS_STEPS = [
  {
    icon: Calendar,
    title: "Book & Share Calendar",
    description: "Choose your date and share your Airbnb calendar so we never double-book.",
  },
  {
    icon: ClipboardCheck,
    title: "We Clean Between Guests",
    description: "Our team arrives on time and follows our detailed turnover checklist.",
  },
  {
    icon: Camera,
    title: "Photo Confirmation Sent",
    description: "You receive a photo report so you know every room is guest-ready.",
  },
  {
    icon: Star,
    title: "Guest Arrives to Perfection",
    description: "Five-star reviews start with a spotless first impression.",
  },
];

const AREAS = [
  { name: "Short North", href: "/services/airbnb-turnover-cleaning/short-north" },
  { name: "German Village", href: "/services/airbnb-turnover-cleaning" },
  { name: "Downtown Columbus", href: "/services/airbnb-turnover-cleaning" },
  { name: "Clintonville", href: "/services/airbnb-turnover-cleaning" },
  { name: "Columbus", href: "/services/airbnb-turnover-cleaning" },
];

const FAQS = [
  {
    q: "How fast can you turn over a property?",
    a: "Most 1–2 bedroom units are done in 2–3 hours. 3BR+ typically 3–4 hours. We can often do same-day turnovers if you book by morning.",
  },
  {
    q: "Do you provide linens?",
    a: "We can make beds with linens you provide, or we can coordinate with a linen service. Ask us when you book.",
  },
  {
    q: "Can you sync with my Airbnb calendar?",
    a: "Yes. Share your iCal link and we’ll avoid booking on reserved dates. We also block the time on our side once you confirm.",
  },
  {
    q: "What if damage or issues are found?",
    a: "We note and photograph any damage or missing items and send you a report so you can follow up with guests or file a claim.",
  },
  {
    q: "Do you restock supplies?",
    a: "We can restock toilet paper, soap, and other basics if you leave supplies on-site. Tell us your preferences when you book.",
  },
];

export default function AirbnbTurnoverPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/airbnb-turnover-cleaning" />

      {/* Hero */}
      <section className="mb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInMount duration={0.5} delay={0}>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
              Airbnb Turnover Cleaning in Columbus, OH
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Guest-Ready Turnovers in 2–4 Hours. Keep Your Superhost Status.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
                <Link href="/booking">Book Your Turnover Now</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Insured & Bonded
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> Same-Day Available
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" /> 5-Star Standard
              </span>
            </div>
          </FadeInMount>
          <SlideUp className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl" delay={0.1}>
            <Image
              src={HERO_IMAGE}
              alt="Clean, staged bedroom ready for Airbnb guests"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </SlideUp>
        </div>
      </section>

      {/* What's Included */}
      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            What&apos;s Included
          </h2>
          <p className="mt-2 text-muted-foreground">
            Room-by-room checklist so every turnover is consistent.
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

      {/* Our Process */}
      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Our Process
          </h2>
          <p className="mt-2 text-muted-foreground">
            From booking to guest check-in, we make it simple.
          </p>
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

      {/* Pricing */}
      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Pricing
          </h2>
          <p className="mt-2 text-muted-foreground">
            Transparent pricing by property size. Add-ons available.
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
                  <td className="px-6 py-4">Studio</td>
                  <td className="px-6 py-4 font-semibold">$99</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-6 py-4">1 Bedroom</td>
                  <td className="px-6 py-4 font-semibold">$129</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-6 py-4">2 Bedrooms</td>
                  <td className="px-6 py-4 font-semibold">$169</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-6 py-4">3 Bedrooms</td>
                  <td className="px-6 py-4 font-semibold">$219</td>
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

      {/* Why ShineUP for Airbnb Turnover */}
      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Why ShineUP for Airbnb Turnover
          </h2>
          <p className="mt-2 text-muted-foreground">
            Built for hosts who care about reviews and reliability.
          </p>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.08}>
            <div className="card-shineup">
              <h3 className="font-bold text-foreground">Same-Day Turnovers</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Need a quick flip? We often have same-day slots. Book early for best availability.
              </p>
            </div>
            <div className="card-shineup">
              <h3 className="font-bold text-foreground">Photo Confirmation Report</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Get a photo report after each clean so you know every room is guest-ready.
              </p>
            </div>
            <div className="card-shineup">
              <h3 className="font-bold text-foreground">Calendar Sync</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Share your iCal and we avoid reserved dates. No double-bookings.
              </p>
            </div>
            <div className="card-shineup">
              <h3 className="font-bold text-foreground">Damage Inspection</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We note and document any damage or missing items for your records.
              </p>
            </div>
          </StaggerSlideUp>
        </section>
      </FadeIn>

      {/* Areas We Serve */}
      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Areas We Serve for Airbnb Turnover
          </h2>
          <p className="mt-2 text-muted-foreground">
            Proudly serving Columbus and surrounding neighborhoods.
          </p>
          <StaggerFadeInView className="mt-8 flex flex-wrap gap-3" staggerDelay={0.05}>
            {AREAS.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="min-h-[44px] rounded-full border-2 border-primary/30 bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/10"
              >
                {area.name}
              </Link>
            ))}
          </StaggerFadeInView>
        </section>
      </FadeIn>

      {/* FAQ */}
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

      {/* Final CTA */}
      <FadeIn>
        <section className="section-navy rounded-2xl px-8 py-12 text-center md:px-12">
          <h2 className="text-2xl font-bold text-white lg:text-4xl">
            Book Your Airbnb Turnover in Columbus
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-white/85">
            Same-day and next-day slots often available. Get your property guest-ready.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 lg:flex-row">
            <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
              <Link href="/booking">Book Now</Link>
            </Button>
            <a
              href="tel:+16145551234"
              className="min-h-[44px] flex items-center text-white/90 underline hover:text-white"
            >
              (614) 555-1234
            </a>
          </div>
        </section>
      </FadeIn>

      <CTABanner />
    </div>
  );
}
