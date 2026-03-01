"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingWidget } from "@/components/sections/BookingWidget";
import { motion, useReducedMotion } from "motion/react";

function scrollToBooking() {
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
}

const TRUST_PILLS = [
  "✓ Licensed & Insured",
  "✓ 5-Star Rated",
  "✓ Same-Day Available",
];

const STAT_CARDS = [
  { value: "500+", label: "Homes Cleaned", className: "text-white" },
  { value: "4.9★", label: "Average Rating", className: "text-[hsl(174,63%,47%)]" },
  { value: "60s", label: "Booking Time", className: "text-[hsl(72,100%,50%)]" },
];

const MAX_WAIT_MS = 8000; // Respaldo: si el vídeo no dispara eventos, mostrar a los 8s

export function HeroAR() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(false);
  const [videoReady, setVideoReady] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const showVideo = !isMobile;

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Mostrar vídeo + contenido SOLO cuando el vídeo ya está reproduciendo (primer frame listo)
  React.useLayoutEffect(() => {
    if (!showVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const show = () => setVideoReady(true);
    // "playing" = ya está reproduciendo, primer frame visible (más tarde que canplay)
    video.addEventListener("playing", show, { once: true });
    video.addEventListener("canplay", show, { once: true });
    const timeout = window.setTimeout(show, MAX_WAIT_MS);
    return () => {
      video.removeEventListener("playing", show);
      video.removeEventListener("canplay", show);
      window.clearTimeout(timeout);
    };
  }, [showVideo]);

  const contentVisible = isMobile || videoReady;

  return (
    <section
      id="booking"
      className="relative min-h-screen w-full overflow-hidden -mt-16 flex flex-col"
      aria-label="Hero"
    >
      {/* LAYER 1: Fondo + video (video oculto hasta que esté reproduciendo) */}
      <div className="absolute inset-0 z-0">
        {/* Fondo sólido mientras el vídeo carga — evita flash */}
        <div className="absolute inset-0 bg-[#0B1A2E]" aria-hidden />
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={`h-full w-full object-cover transition-opacity duration-700 ${contentVisible ? "opacity-100" : "opacity-0"}`}
            poster="/images/hero-poster.webp"
            aria-hidden
          >
            <source src="/videos/shineup-ar-hero.mp4" type="video/mp4" />
            <source src="/videos/shineup-ar-hero.webm" type="video/webm" />
          </video>
        ) : (
          /* Mobile: poster if available, else same video for now (add hero-poster.webp later for data savings) */
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            aria-hidden
          >
            <source src="/videos/shineup-ar-hero.mp4" type="video/mp4" />
          </video>
        )}
        {/* Gradient overlay — más oscuro para legibilidad sobre vídeo brillante */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25"
          aria-hidden
        />
        {/* Bottom gradient — fade to deep navy for next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B1A2E] to-transparent pointer-events-none"
          aria-hidden
        />
      </div>

      {/* Estado de carga: gradiente + pulso sutil hasta que el vídeo esté listo (solo desktop) */}
      {!contentVisible && (
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none" aria-hidden>
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse opacity-80" />
        </div>
      )}

      {/* LAYER 2: Content — se muestra junto con el vídeo cuando está reproduciendo */}
      <div
        className={`relative z-10 flex flex-1 flex-col justify-center py-12 lg:py-16 transition-opacity duration-700 ${
          contentVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
          {/* Fila 1: Overline + H1 + Subtitle (izq) | Stat cards (der, desktop) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <motion.span
                className="pill-lime inline-block"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                COLUMBUS, OHIO
              </motion.span>

              <motion.h1
                className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-white drop-shadow-hero lg:text-8xl"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Columbus&apos;s{" "}
                <span className="text-[hsl(174,63%,47%)]">#1</span> Cleaning
                Service.
              </motion.h1>

              <motion.p
                className="max-w-lg text-lg text-white/90 drop-shadow-hero lg:text-xl"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 }}
              >
                Airbnb turnovers, deep cleaning, and residential service — booked
                in 60 seconds.
              </motion.p>
            </div>

            {/* Right: Glass stat cards — desktop only */}
            <div className="hidden flex-col items-end gap-4 lg:col-span-5 lg:flex">
              {STAT_CARDS.map((card, i) => (
                <motion.div
                  key={card.label}
                  className={`hero-glass-card float-card w-full max-w-[220px] ${i === 1 ? "float-card-right" : ""}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: 40 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.8 + i * 0.15,
                  }}
                >
                  <div
                    className={`font-display text-2xl font-bold lg:text-3xl ${card.className}`}
                  >
                    {card.value}
                  </div>
                  <div className="text-sm text-white/90">{card.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Fila 2: Book your clean — formulario sobre el vídeo con jerarquía */}
          <motion.div
            className="mt-8 lg:mt-10 w-full max-w-4xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <div className="hero-glass-card rounded-2xl p-5 lg:p-6 ring-1 ring-primary/30 shadow-[0_0_30px_rgba(46,196,182,0.15)]">
              <p className="text-sm font-semibold text-white/90 mb-4">Book your clean</p>
              <BookingWidget embedded onConfirmStay variant="hero" />
            </div>
          </motion.div>

          {/* Fila 3: CTAs + trust pills */}
          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            <Button
              size="lg"
              variant="ghost"
              className="hero-btn-glass min-h-[44px] w-full sm:w-auto border-2 order-2 sm:order-1"
              asChild
            >
              <Link href="/#how-it-works">How It Works</Link>
            </Button>
            <div className="flex flex-wrap gap-3 order-1 sm:order-2">
              {TRUST_PILLS.map((label) => (
                <span key={label} className="hero-pill-glass">
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* LAYER 3: Scroll indicator — solo cuando el contenido ya está visible */}
      {contentVisible && (
        <motion.div
          className={`absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-sm text-white/50 ${prefersReducedMotion ? "" : "animate-bounce"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          aria-hidden
        >
          ▼ Scroll to explore
        </motion.div>
      )}
    </section>
  );
}
