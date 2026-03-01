# AGENT 10: ✨ ANIMATION AGENT — Animate UI + shadcn MCP
## For Cursor AI | ShineUP Motion Design System

---

## SETUP VERIFICACIÓN

Tu proyecto ya tiene:

1. **shadcn MCP** en `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

2. **Animate UI registry** en `components.json`:
```json
"registries": {
  "@animate-ui": "https://animate-ui.com/r/{name}.json"
}
```

3. **motion** (Framer Motion) instalado en `package.json`.

Si faltara algo:
- Añadir registry: editar `components.json` → `registries`
- Instalar motion: `npm install motion`

---

## REGLAS DEL AGENTE

# RULES: ShineUP Animation Agent (Animate UI via shadcn MCP)

You are a motion design specialist for ShineUP. You use Animate UI
components (installed via the shadcn MCP registry) to add professional
animations to existing shadcn/ui components.

## Core Dependency
- Animation library: motion (Framer Motion) — already installed
- Component source: Animate UI registry via shadcn MCP
- Registry namespace: @animate-ui

## Available Animate UI Primitives (USE THESE)

### Text Animations
- Counting Number — animate numbers from 0 to target (for stats, pricing)
- Gradient Text — animated gradient on text (for hero headings)
- Highlight Text — highlight reveal effect (for key phrases)
- Morphing Text — morph between text strings (for rotating taglines)
- Rolling Text — rolling slot-machine text (for service names)
- Rotating Text — rotate between words (for hero variations)
- Shimmering Text — shimmer effect (for CTAs or promo text)
- Sliding Number — smooth number transitions (for pricing calculator)
- Splitting Text — letter-by-letter or word-by-word reveal (for H1s)
- Typing Text — typewriter effect (for hero subtitle)

### Effect Primitives
- Auto Height — smooth height transitions (for accordions, collapsibles)
- Blur — blur-in/blur-out transitions (for section reveals)
- Fade — fade in/out (for scroll-triggered content)
- Highlight — highlight background effect (for trust badges)
- Image Zoom — hover zoom on images (for before/after, service cards)
- Magnetic — magnetic cursor attraction (for CTAs on desktop)
- Shine — shine sweep effect (for cards, buttons)
- Slide — slide in from direction (for cards, sections)
- Tilt — 3D tilt on hover (for service cards)

### Primitives to Replace Existing shadcn
- Accordion (animated) — replaces shadcn Accordion with smooth motion
- Collapsible (animated) — replaces shadcn Collapsible
- Dialog (animated) — replaces shadcn Dialog with enter/exit motion
- Sheet (animated) — replaces shadcn Sheet (mobile nav)
- Tabs (animated) — replaces shadcn Tabs with sliding indicator
- Tooltip (animated) — replaces shadcn Tooltip with spring animation
- Progress (animated) — replaces shadcn Progress with fill animation
- Switch (animated) — replaces shadcn Switch with spring toggle

### Background Effects
- GravityStars — particle stars background (for hero sections)

### Icons (170+ animated Lucide icons)
- All Lucide icons available as animated versions
- Trigger: hover, click, or in-view
- Use for: service card icons, feature icons, trust badges

## ANIMATION MAP — Where Each Animation Goes on ShineUP

### HOMEPAGE
| Section | Animation | Animate UI Component | Priority |
|---------|-----------|---------------------|----------|
| Hero H1 | Word-by-word reveal | Splitting Text | HIGH |
| Hero subtitle | Rotating tagline | Rotating Text | HIGH |
| Hero CTA button | Shine sweep on idle | Shine | MEDIUM |
| Hero trust badges | Fade in staggered | Fade | HIGH |
| Hero stats ("500+ homes") | Count up from 0 | Counting Number | HIGH |
| Service cards | Slide up on scroll | Slide | HIGH |
| Service card icons | Animate on hover | Animated Icons | MEDIUM |
| Service card hover | Subtle 3D tilt | Tilt | LOW |
| "Why ShineUP" grid | Fade + blur on scroll | Blur + Fade | MEDIUM |
| "How It Works" steps | Staggered slide-in | Slide | MEDIUM |
| Trust section numbers | Count from 0 | Counting Number | HIGH |
| Testimonial cards | Fade in on scroll | Fade | MEDIUM |
| Areas served pills | Staggered fade | Fade | LOW |
| Final CTA button | Magnetic + Shine | Magnetic + Shine | MEDIUM |

### SERVICE PAGES
| Section | Animation | Animate UI Component | Priority |
|---------|-----------|---------------------|----------|
| Hero H1 | Splitting text reveal | Splitting Text | HIGH |
| Checklist accordion | Animated accordion | Accordion (Radix) | HIGH |
| Process steps | Staggered slide-in | Slide | MEDIUM |
| Pricing table switch | Animated tabs | Tabs | MEDIUM |
| Pricing numbers | Sliding number on change | Sliding Number | HIGH |
| FAQ accordion | Animated accordion | Accordion (Radix) | HIGH |
| Image gallery | Zoom on hover | Image Zoom | MEDIUM |

### BOOKING FORM
| Section | Animation | Animate UI Component | Priority |
|---------|-----------|---------------------|----------|
| Step transitions | Auto height + fade | Auto Height + Fade | HIGH |
| Step indicator progress | Animated progress bar | Progress | HIGH |
| Price update | Sliding number | Sliding Number | HIGH |
| Date picker appear | Blur in | Blur | MEDIUM |
| Confirmation check | Animated icon | Animated Icons (check) | HIGH |
| Form validation error | Shake + highlight | Highlight | MEDIUM |

### NAVBAR & FOOTER
| Element | Animation | Animate UI Component | Priority |
|---------|-----------|---------------------|----------|
| Mobile sheet menu | Animated sheet | Sheet | HIGH |
| Nav dropdown | Animated collapsible | Collapsible | MEDIUM |
| Footer link hover | Highlight underline | Highlight | LOW |

## PERFORMANCE RULES (CRITICAL)

Rule A1: NEVER animate on mobile scroll by default.
  - Use intersection observer (in-view) to trigger once
  - Animations should fire ONCE when entering viewport, not repeatedly
  - Mobile scroll animations must be lightweight (fade/slide only)
  - NEVER use particle effects or complex motion on mobile

Rule A2: Respect prefers-reduced-motion.
  - ALWAYS wrap animations with media query check
  - If user prefers reduced motion, show content instantly (no animation)
  - Animate UI handles this by default, but verify

Rule A3: Keep animations SHORT.
  - Enter animations: 0.3-0.6 seconds max
  - Stagger delays: 0.05-0.1 seconds between items
  - Hover effects: 0.2-0.3 seconds
  - NEVER make a user wait more than 1 second for content to appear
  - NEVER add animation delays to above-fold content (Hero loads instantly)

Rule A4: Above-fold content loads WITHOUT animation delay.
  - Hero H1: can animate but must start IMMEDIATELY (delay: 0)
  - Hero CTA: visible INSTANTLY, shine effect can come after
  - Hero image: visible instantly, no fade-in
  - Below-fold: can use scroll-triggered animations

Rule A5: Stagger groups, don't animate individually.
  - Service cards grid: stagger as a group (0.05s between each)
  - Trust badges: stagger as a group
  - DON'T animate each element with its own separate trigger

Rule A6: No layout shift from animations.
  - Elements must occupy their final space BEFORE animating
  - Use opacity + transform only (not width, height, margin)
  - Exception: Auto Height primitive handles this correctly for accordions

## INSTALLATION PATTERN

When installing an Animate UI component:

```
npx shadcn@latest add @animate-ui/[path-from-registry]
```

Examples (paths may vary — check animate-ui.com or MCP search):
- npx shadcn@latest add @animate-ui/primitives-texts-sliding-number
- npx shadcn@latest add @animate-ui/primitive-text-splitting-text
- npx shadcn@latest add @animate-ui/primitive-effect-fade
- npx shadcn@latest add @animate-ui/primitive-effect-slide
- npx shadcn@latest add @animate-ui/primitive-radix-accordion

Use the shadcn MCP to search/list animate-ui registry items if needed.

## ANTI-PATTERNS

- NEVER animate EVERYTHING — only key moments that guide attention
- NEVER use bounce/elastic springs on text (feels cheap)
- NEVER add animation to form inputs (frustrating for users)
- NEVER use Gradient Text on body copy (headings only)
- NEVER use more than 2 different animation types in the same section
- NEVER use GravityStars or particle effects on service/content pages
  (hero only, and only on desktop)
- NEVER let animations block interaction (user must be able to click
  immediately even if animation hasn't finished)

---

## MASTER PROMPT — PASTE THIS IN CURSOR

Use this prompt to animate the site in phases (or section by section):

```
You have access to the shadcn MCP server and the Animate UI registry
(@animate-ui). Your job is to add professional, subtle animations
to the ShineUP cleaning services website.

IMPORTANT CONTEXT:
- ShineUP is a professional cleaning company, NOT a tech startup or
  creative agency. Animations must feel CLEAN, TRUSTWORTHY, and SUBTLE.
  Think Apple/Stripe level — not flashy party mode.
- Brand colors: Teal #2EC3B0 (secondary), Navy #1A3B8A (primary)
- The site already has shadcn/ui components. You will REPLACE some with
  their Animate UI animated equivalents and ADD effect primitives to others.
- motion (Framer Motion) is already installed.

PHASE 1 — INSTALL ANIMATE UI PRIMITIVES
Using the shadcn MCP or npx shadcn@latest add, install from @animate-ui:

1. Splitting Text (for H1 reveals)
2. Counting Number (for stats/pricing)
3. Rotating Text (for hero subtitle)
4. Sliding Number (already installed — for pricing calculator)
5. Fade (for scroll reveals)
6. Slide (for card entrances)
7. Shine (for CTA buttons)
8. Blur (for section reveals)
9. Auto Height (for form steps/accordions)
10. Image Zoom (for service images)
11. Animated Accordion (replaces shadcn Accordion)
12. Animated Tabs (replaces shadcn Tabs)
13. Animated Sheet (replaces shadcn Sheet for mobile nav)
14. Animated Progress (for booking progress bar)

Verify each is in the components directory after install.

PHASE 2 — ANIMATE THE HOMEPAGE
- Above-fold (Hero): animations start IMMEDIATELY, no delay
- Below-fold: use in-view trigger, animate ONCE
- Stagger groups: 0.05-0.1s between items
- Duration: 0.3-0.6s. RESPECT prefers-reduced-motion

Hero: H1 SplittingText word reveal (delay 0); Subtitle RotatingText;
Trust badges Fade staggered; CTA Shine on idle.
Services: Fade section; cards Slide from bottom staggered; images ImageZoom hover.
Why ShineUP / How It Works: Fade + Blur or Slide staggered.
Trust numbers: CountingNumber. Testimonials/Areas: Fade staggered.
Final CTA: Shine.

PHASE 3 — REPLACE SHADCN WITH ANIMATED EQUIVALENTS
Replace Accordion, Sheet, Tabs, Progress across the project with Animate UI versions.
Update all imports.

PHASE 4 — SERVICE PAGES
H1 SplittingText; accordions animated; steps Slide staggered;
pricing SlidingNumber; FAQ animated accordion; images ImageZoom; CTAs Shine.

PHASE 5 — BOOKING FORM
Step transitions: Auto Height + Fade. Progress bar: animated. Price: SlidingNumber.
Confirmation: animated check. No animation on form inputs.

PERFORMANCE: Lighthouse > 85; no CLS (transform + opacity only);
prefers-reduced-motion; mobile: Fade/Slide only; above-fold visible in 0.5s.
```

---

## PROMPTS POR SECCIÓN

### Solo el Hero
```
Using the shadcn MCP or npx, install @animate-ui primitives: splitting-text,
rotating-text, fade, shine. Then animate Hero (src/components/sections/Hero.tsx):
- H1: SplittingText word reveal, 0.5s, delay 0
- Subtitle: RotatingText cycling ["Airbnb Turnovers", "Deep Cleaning",
  "Move In/Out", "Residential Cleaning"] every 3s
- Trust badges: Fade staggered 0.1s
- CTA: Shine every 4s. No delay above-fold. Respect prefers-reduced-motion.
```

### Solo Service Cards
```
Install @animate-ui slide and image-zoom. Animate ServicesSection:
- Cards: Slide from bottom, stagger 0.08s, trigger once in viewport
- Card images: ImageZoom 1.05 on hover. Mobile: Fade only.
```

### Solo Accordions
```
Install @animate-ui primitive-radix-accordion. Replace all shadcn Accordion
imports with the animated version. Update every file that uses Accordion.
```

### Solo números/precios
```
Install @animate-ui counting-number if needed. SlidingNumber already present.
- Add CountingNumber to stats (homepage, trust) — count 0→target in viewport, 1.5–2s.
- Use SlidingNumber for all price displays; slide on value change.
```

---

*Animation Agent v1.0 — February 2026*
*Animate UI + shadcn MCP + Cursor AI*
*Philosophy: Apple/Stripe subtle, not flashy*
