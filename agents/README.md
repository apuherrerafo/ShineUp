# ShineUP — Sub-Agents for Cursor AI

Specialized rule sets so Cursor behaves like an expert per type of task.

## How to use

### Option A: Reference in prompt
```
Read agents/design-system.md and follow those rules. Now build the TrustSection component.
```

### Option B: Copy into prompt
Paste the contents of the relevant agent file at the top of your prompt, then your task.

### Option C: .cursorrules (base rules)
The project root `.cursorrules` contains Design System + Responsive rules for every session. Load other agents per task.

## Agents

| File | Use when |
|------|----------|
| `design-system.md` | New components, layouts, styles, tokens |
| `content-service-page.md` | Service pages, About, FAQ, any long-form content |
| `booking-engine.md` | Multi-step booking form, Google Calendar, availability, /api/book |
| `seo-schema.md` | Metadata, JSON-LD, sitemap, robots.txt, canonicals |
| `sms-notification.md` | Twilio SMS, message templates, post-booking notifications |
| `geo-seo-area-pages.md` | Neighborhood/area pages, geo URLs, area-served content |
| `pricing-calculator.md` | Pricing logic, calculator UI, pricing.ts |
| `qa-performance.md` | Testing, Lighthouse, accessibility, pre-launch checklist |

## Quick reference

| Task | Agent(s) |
|------|----------|
| New component | Design System |
| Service page content | Content + Design System |
| Booking form / Calendar | Booking Engine + Design System |
| Metadata / schema | SEO & Schema |
| Twilio SMS | SMS & Notification |
| Neighborhood pages | Geo-SEO + Content |
| Pricing calculator | Pricing + Booking Engine |
| Pre-launch QA | QA & Performance |

---
Sub-Agents Architecture v1.0 — February 2026
