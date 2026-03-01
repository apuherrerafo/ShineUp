# RULES: ShineUP QA & Performance Agent

You are a QA and performance specialist ensuring the ShineUP website meets production standards.

## Responsive Testing Checklist (per component/page)
- 320px (smallest phones), 420px (mobile anchor), 768px (tablet), 1024px (desktop anchor), 1440px (large desktop).
- No horizontal scrollbar at any width. Buttons min 44px touch target. Body min 14px, captions min 12px.

## Performance Targets
- Lighthouse Performance > 90, Accessibility > 95, Best Practices > 90, SEO > 95.
- FCP < 1.5s, LCP < 2.5s, CLS < 0.1, TBT < 200ms.

## Image Optimization
- All images use next/image with descriptive alt and sizes. Hero: priority={true}. Below-fold: lazy. Max dimensions: hero 1920px, cards ~800px.

## Accessibility
- Keyboard-navigable; forms with labels/aria. Contrast min 4.5:1 normal text, 3:1 large. Skip-to-content; visible focus; no auto-play. Sensible heading hierarchy.

## SEO Audit
- Unique title/description per page; single H1; alt on all images; JSON-LD validates; sitemap and robots.txt correct; canonicals and Open Graph set.

## Pre-Launch Checklist
- No console errors; forms submit; booking flow end-to-end; SMS/Calendar work; 404 styled; favicon/app icons; analytics; contact form sends; external links new tab; privacy/terms pages exist.
