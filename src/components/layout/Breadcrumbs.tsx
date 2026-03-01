"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeInMount } from "@/lib/motion";

const LABELS: Record<string, string> = {
  services: "Services",
  "airbnb-turnover-cleaning": "Airbnb Turnover Cleaning",
  "short-north": "Short North",
  "residential-cleaning": "Residential Cleaning",
  "deep-cleaning": "Deep Cleaning",
  "move-in-move-out-cleaning": "Move In / Move Out",
  "post-construction-cleaning": "Post-Construction Cleaning",
  about: "About",
  booking: "Booking",
  contact: "Contact",
  faq: "FAQ",
  pricing: "Pricing",
};

function getLabel(segment: string): string {
  return LABELS[segment] ?? segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

type BreadcrumbsProps = {
  path?: string;
};

export function Breadcrumbs({ path }: BreadcrumbsProps) {
  const segments = path ? path.split("/").filter(Boolean) : ["Home"];
  const items = path
    ? [{ label: "Home", href: "/" }, ...segments.map((seg, i) => ({
        label: getLabel(seg),
        href: "/" + segments.slice(0, i + 1).join("/"),
      }))]
    : [{ label: "Home", href: "/" }];

  return (
    <FadeInMount duration={0.4} delay={0}>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-4 w-4 shrink-0 opacity-50" />}
              {i === items.length - 1 ? (
                <span className="font-medium text-foreground">{item.label}</span>
              ) : (
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </FadeInMount>
  );
}
