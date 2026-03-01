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
import { ShieldCheck, Star, Calendar, Users, Heart, Repeat } from "lucide-react";
import { FadeIn, FadeInMount, SlideUp, StaggerFadeInView, StaggerSlideUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Residential Cleaning in Columbus, OH | ShineUP",
  description:
    "Recurring house cleaning in Columbus, OH. Weekly, bi-weekly, or monthly. Same team every visit. Dublin, Upper Arlington, Westerville & more. Book online.",
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop";

const INCLUDED_ITEMS = [
  {
    title: "Kitchen",
    body: "Counters, sink, appliances wiped. Floors swept and mopped.",
  },
  {
    title: "Bathrooms",
    body: "Toilet, shower/tub, mirrors, sinks. Floors cleaned.",
  },
  {
    title: "Bedrooms",
    body: "Dusting, vacuuming, bed making. Surfaces and floors.",
  },
  {
    title: "Living Areas",
    body: "Dusting, vacuuming, tidying. Pillows and surfaces.",
  },
  {
    title: "Extras (on request)",
    body: "Laundry, dishes, light organizing. Tell us your priorities.",
  },
];

const PROCESS_STEPS = [
  {
    icon: Calendar,
    title: "Choose Your Frequency",
    description: "Weekly, bi-weekly, or monthly. We’ll find a recurring slot that works.",
  },
  {
    icon: Users,
    title: "Meet Your Dedicated Team",
    description: "Same cleaners every visit. They learn your home and preferences.",
  },
  {
    icon: Repeat,
    title: "Consistent Clean Every Visit",
    description: "We follow your custom plan so nothing is missed.",
  },
  {
    icon: Heart,
    title: "Adjust Anytime",
    description: "Add rooms, skip a date, or change frequency. We’re flexible.",
  },
];

const AREAS = [
  "Dublin",
  "Upper Arlington",
  "Westerville",
  "German Village",
  "Clintonville",
  "Worthington",
  "Bexley",
  "Grandview Heights",
  "Columbus",
];

const FAQS = [
  {
    q: "Will I have the same cleaner every time?",
    a: "Yes. We assign a dedicated team to your home so you get consistency and they learn your preferences.",
  },
  {
    q: "Can I customize what gets cleaned?",
    a: "Absolutely. We’ll build a plan that matches your priorities—certain rooms, extras like laundry or dishes, and any areas to skip.",
  },
  {
    q: "What’s your cancellation policy?",
    a: "We ask for 24 hours notice to reschedule or cancel. We’ll work with you for emergencies.",
  },
  {
    q: "Do you clean apartments?",
    a: "Yes. Apartments, condos, and single-family homes. We serve all of Columbus and surrounding areas.",
  },
  {
    q: "Do you bring supplies?",
    a: "Yes. We bring our own equipment and cleaning products. If you prefer specific products, we can use yours.",
  },
];

export default function ResidentialCleaningPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/residential-cleaning" />

      <section className="mb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInMount duration={0.5} delay={0}>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
              Residential Cleaning in Columbus, OH
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              A Cleaner Home, Every Week. Trusted by Columbus Families.
            </p>
            <div className="mt-6">
              <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
                <Link href="/booking">Book Your First Clean</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Insured & Bonded
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Same Team Every Visit
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" /> 5-Star Rated
              </span>
            </div>
          </FadeInMount>
          <SlideUp className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl" delay={0.1}>
            <Image
              src={HERO_IMAGE}
              alt="Clean, cozy living room"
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
          Standard tasks every visit. Customize with add-ons.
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
          Recurring plans save you more. Starting prices below.
        </p>
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 font-semibold text-foreground">Frequency</th>
                <th className="px-6 py-4 font-semibold text-foreground">Starting At</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="px-6 py-4">Weekly</td>
                <td className="px-6 py-4 font-semibold">$129</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">Bi-Weekly</td>
                <td className="px-6 py-4 font-semibold">$149</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-6 py-4">Monthly</td>
                <td className="px-6 py-4 font-semibold">$179</td>
              </tr>
              <tr>
                <td className="px-6 py-4">One-Time</td>
                <td className="px-6 py-4 font-semibold">$199</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Button className="btn-shineup mt-6 w-full rounded-full lg:w-auto" asChild>
          <Link href="/booking">Get Your Price & Book</Link>
        </Button>
        </section>
      </FadeIn>

      <FadeIn className="mb-20">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Why ShineUP for Residential Cleaning
          </h2>
          <StaggerSlideUp className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4" staggerDelay={0.08}>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Same Team Every Visit</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your cleaners get to know your home. No reintroducing yourself every time.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Frequency Discounts</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Weekly and bi-weekly plans get the best per-visit rate. Lock in your price.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Pet-Friendly</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We’re used to pets. Tell us about yours and we’ll work around them safely.
            </p>
          </div>
          <div className="card-shineup">
            <h3 className="font-bold text-foreground">Custom Cleaning Plans</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Focus on the rooms and tasks that matter most to you. We’ll build a plan that fits.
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
            Book Your House Cleaning in Columbus
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-white/85">
            Same team, consistent clean. Start with one visit or set up recurring.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 lg:flex-row">
            <Button size="lg" className="btn-shineup w-full rounded-full lg:w-auto" asChild>
              <Link href="/booking">Book Now</Link>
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
