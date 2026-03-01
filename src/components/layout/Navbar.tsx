"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

const SERVICE_LINKS = [
  { label: "Airbnb Turnover", href: "/services/airbnb-turnover-cleaning" },
  { label: "Residential Cleaning", href: "/services/residential-cleaning" },
  { label: "Deep Cleaning", href: "/services/deep-cleaning" },
  { label: "Move In / Move Out", href: "/services/move-in-move-out-cleaning" },
  { label: "Post-Construction", href: "/services/post-construction-cleaning" },
];

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

function scrollToBooking() {
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const scrolled = useScrolled(50);
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[#0B1A2E]/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-display font-bold text-xl transition-colors",
            scrolled ? "text-foreground hover:text-foreground/90" : "hero-nav-text"
          )}
        >
          ShineUP
        </Link>

        {/* Desktop nav — hidden below lg */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={cn(
                "flex items-center gap-0.5 px-3 py-2 text-sm font-medium transition-colors",
                scrolled ? "text-foreground/80 hover:text-foreground" : "hero-nav-text",
                servicesOpen && (scrolled ? "text-foreground border-b-2 border-primary" : "text-white border-b-2 border-white")
              )}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <ChevronDown className="h-4 w-4" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 mt-0 w-56 rounded-lg border border-border bg-background py-2 shadow-lg">
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                    onClick={() => setServicesOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/services"
                  className="block border-t border-border px-4 py-2 text-sm font-medium text-primary hover:bg-muted"
                  onClick={() => setServicesOpen(false)}
                >
                  All Services
                </Link>
              </div>
            )}
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-sm font-medium transition-colors",
                scrolled ? "text-foreground/80 hover:text-foreground" : "hero-nav-text"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: phone + CTA (desktop) */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+16145551234"
            className={cn(
              "flex items-center gap-1.5 text-sm font-medium transition-colors",
              scrolled ? "text-foreground/80 hover:text-foreground" : "hero-nav-text"
            )}
          >
            <Phone className="h-4 w-4" />
            (614) 555-1234
          </a>
          {isHome ? (
            <Button size="sm" className="btn-primary" onClick={scrollToBooking}>
              Book Now
            </Button>
          ) : (
            <Button asChild size="sm" className="btn-primary">
              <Link href="/#booking">Book Now</Link>
            </Button>
          )}
        </div>

        {/* Mobile: hamburger + Sheet */}
        <div className="flex items-center gap-2 lg:hidden">
          {isHome ? (
            <Button size="sm" variant="ghost" className="btn-ghost rounded-lg" onClick={scrollToBooking}>
              Book Now
            </Button>
          ) : (
            <Button asChild size="sm" variant="ghost" className="btn-ghost rounded-lg">
              <Link href="/#booking">Book Now</Link>
            </Button>
          )}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={scrolled ? "text-foreground hover:bg-foreground/10" : "hero-nav-text hover:bg-white/10"}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex flex-col border-l border-white/10 bg-secondary text-white [&>button]:text-white [&>button]:hover:bg-white/10"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-white">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-1 flex-col gap-0 pt-4" aria-label="Mobile">
                <div className="border-b border-white/10 pb-4">
                  <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-white/60">
                    Services
                  </p>
                  {SERVICE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block border-b border-white/10 py-3 text-lg text-white/90 transition-colors hover:text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="block py-3 text-lg font-medium text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    All Services
                  </Link>
                </div>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block border-b border-white/10 py-3 text-lg text-white/90 transition-colors hover:text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="tel:+16145551234"
                  className="flex items-center gap-2 border-b border-white/10 py-3 text-lg text-white/90 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  <Phone className="h-5 w-5" />
                  (614) 555-1234
                </a>
              </nav>
              <div className="border-t border-white/10 pt-4">
                {isHome ? (
                  <Button
                    className="btn-primary w-full"
                    onClick={() => { setMobileOpen(false); scrollToBooking(); }}
                  >
                    Book Now
                  </Button>
                ) : (
                  <Button asChild className="btn-primary w-full">
                    <Link href="/#booking" onClick={() => setMobileOpen(false)}>
                      Book Now
                    </Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
