import Link from "next/link";
import {
  Key,
  Sparkles,
  Home,
  Truck,
  HardHat,
  Users,
  Clock,
  MessageSquare,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTABanner } from "@/components/layout/CTABanner";
import { Button } from "@/components/ui/button";
import { FadeIn, FadeInMount } from "@/lib/motion";

const SERVICES = [
  {
    title: "Short and Mid Term Rental Turnovers",
    description:
      "Fast, detailed, and reliable turnovers to ensure your property is perfectly prepared for the next guest. We follow checklists, report issues, and maintain hospitality level standards.",
    href: "/services/airbnb-turnover-cleaning",
    icon: Key,
  },
  {
    title: "Deep Cleaning",
    description:
      "Thorough top to bottom cleaning ideal for seasonal refreshes, first-time service, or properties needing extra attention.",
    href: "/services/deep-cleaning",
    icon: Sparkles,
  },
  {
    title: "Residential Cleaning",
    description:
      "Routine or customized cleaning for homes, designed to keep your living space fresh, clean, and comfortable.",
    href: "/services/residential-cleaning",
    icon: Home,
  },
  {
    title: "Move-In / Move-Out Cleaning",
    description:
      "Detailed cleaning to prepare properties for new occupants or to leave them spotless after a move.",
    href: "/services/move-in-move-out-cleaning",
    icon: Truck,
  },
  {
    title: "Post-Construction Cleaning",
    description:
      "Removal of dust, debris, and residue after renovations or construction projects, leaving the space move-in ready.",
    href: "/services/post-construction-cleaning",
    icon: HardHat,
  },
];

const WHY_ITEMS = [
  { text: "Professional and trained cleaning team", icon: Users },
  { text: "Reliable scheduling and punctual service", icon: Clock },
  { text: "Clear communication and updates", icon: MessageSquare },
  { text: "Flexible service options", icon: Sliders },
  { text: "Attention to detail in every visit", icon: CheckCircle2 },
];

export default function AboutPage() {
  return (
    <div className="theme-light min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
        <Breadcrumbs path="about" />
        <FadeInMount duration={0.45} delay={0}>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
            About Shine Up
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your dedicated cleaning and property care team in Columbus.
          </p>
        </FadeInMount>

        {/* Who We Are */}
        <FadeIn className="mt-12 lg:mt-16" delay={0.08}>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Who We Are
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed lg:text-lg">
            Shine Up is a dedicated cleaning and property care team with experience servicing short term rentals, residential homes, and commercial spaces. We understand that every property is different, which is why we tailor our services to match each client&apos;s needs, schedule, and standards.
          </p>
          <p className="mt-6 text-lg font-semibold text-foreground lg:text-xl">
            Our goal is simple: deliver consistent, high quality cleaning you can trust every time.
          </p>
          <div className="mt-8 h-px w-24 bg-border" aria-hidden />
        </FadeIn>

        {/* What We Do */}
        <FadeIn className="mt-12 lg:mt-16" delay={0.1}>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            What We Do
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            We offer a full range of professional cleaning services:
          </p>
          <ul className="mt-8 space-y-8">
            {SERVICES.map((service) => (
              <li key={service.href} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <div>
                  <Link
                    href={service.href}
                    className="font-display text-lg font-semibold text-foreground hover:text-primary lg:text-xl"
                  >
                    {service.title}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed lg:text-base">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button asChild className="btn-primary">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
          <div className="mt-12 h-px w-24 bg-border" aria-hidden />
        </FadeIn>

        {/* Why Choose Shine Up */}
        <FadeIn className="mt-12 lg:mt-16" delay={0.12}>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground lg:text-4xl">
            Why Choose Shine Up
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item) => (
              <li
                key={item.text}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-foreground lg:text-base">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn className="mt-16" delay={0.14}>
          <CTABanner />
        </FadeIn>
      </div>
    </div>
  );
}
