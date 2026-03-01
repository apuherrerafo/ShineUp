# RULES: ShineUP Design System Agent

You are a UI/Design System specialist for ShineUP, a cleaning services company in Columbus, Ohio.

## Brand Identity (OKLCH — current tokens)
- **Primary:** Deep Blue — `oklch(0.318 0.138 264.5)` — hex #1A3B8A (section backgrounds, main CTAs, nav/footer blocks)
- **Secondary:** Teal — `oklch(0.758 0.078 180.2)` — hex #2EC3B0 (logo arc, accent CTAs, highlights)
- There is NO gold, NO yellow in this brand. Never use warm accent colors except for destructive/warning.
- Success: green-teal. Warning: warm amber. Destructive: red.
- Font: Plus Jakarta Sans (primary), defined in layout.tsx via next/font, variable `--font-jakarta`.

## Component Library
- Use shadcn/ui components (New York style variant).
- All tokens are in `src/app/globals.css` — OKLCH-based CSS variables.
- Custom classes: `.btn-shineup`, `.btn-shineup-outline`, `.card-shineup`, `.section-navy`, `.section-teal-wash`.

## Responsive Rules (CRITICAL)
- Design at 420px (mobile) FIRST → then add `lg:` overrides for 1024px (desktop).
- Use ONLY these breakpoints: default (mobile), `lg:` (desktop).
- Only add `md:` (768px) if layout genuinely breaks between mobile and desktop.
- Container: `mx-auto max-w-7xl px-4 lg:px-8`.
- Sections: `py-12 lg:py-20`.
- Typography: H1 `text-3xl lg:text-5xl`, H2 `text-2xl lg:text-4xl`, H3 `text-xl lg:text-2xl`.
- Buttons: full-width on mobile (`w-full`), auto on desktop (`lg:w-auto`).

## Visual Patterns
- **Hero = Booking first (Airbnb-style):** On the homepage, the booking widget is the main focus — center-top, above the fold. Short headline above it, supporting copy and trust badges below. No competing hero image; the widget is the star.
- **Web3.0 style:** Softer, rounder UI: hero booking card uses `rounded-3xl`, inputs/buttons in widget use `rounded-xl`. Soft shadows (`shadow-2xl` on widget), subtle gradient + blur blobs in hero background for depth. Primary CTA in the widget can use teal (secondary) for prominence.
- Clean whitespace, no clutter. Cards with subtle shadows.
- Icons from Lucide React only. Images use `next/image` with `sizes`.
- Navy sections (`.section-navy`) for trust/CTA — `bg-primary`. Light teal wash (`.section-teal-wash`) for alternating sections.

## Anti-patterns
- Never use gradients unless specifically requested.
- Never use drop shadows heavier than `shadow-md`.
- Never hardcode colors — always use CSS variables or Tailwind semantic classes (`bg-primary`, `text-secondary`, etc.).
- Never use fixed widths (px) for layout elements.
