import Link from "next/link";
import { Sparkles, Facebook, Instagram } from "lucide-react";

const services = [
  { label: "Residential", href: "/services/residential-cleaning" },
  { label: "Airbnb / STR", href: "/services/airbnb-turnover-cleaning" },
  { label: "Deep Clean", href: "/services/deep-cleaning" },
  { label: "Post-Construction", href: "/services/post-construction-cleaning" },
];

const areas = [
  { label: "Short North", href: "/services/airbnb-turnover-cleaning/short-north" },
  { label: "German Village", href: "/services" },
  { label: "Dublin", href: "/services" },
  { label: "Clintonville", href: "/services" },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Pricing", href: "/pricing" },
];

export function Footer() {
  return (
    <footer className="footer-deep pt-12 pb-8 lg:pt-16 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
              Your trusted <span className="text-primary">cleaning</span> partner in Columbus.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground lg:text-base">
              Join thousands of homeowners and hosts who trust ShineUP. Licensed & Insured.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/booking"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Book Now
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-white/30 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Services
                </h4>
                <ul className="space-y-2">
                  {services.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-foreground/90 transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Areas
                </h4>
                <ul className="space-y-2">
                  {areas.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-foreground/90 transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Company
                </h4>
                <ul className="space-y-2">
                  {company.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-foreground/90 transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground no-underline hover:text-foreground/90"
          >
            <Sparkles className="h-7 w-7 text-primary" aria-hidden />
            <span className="text-lg font-bold">ShineUP</span>
          </Link>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            © 2026 ShineUP. All rights reserved. Columbus, OH.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
