# AGENT 9: 🔎 VISUAL QA AUDITOR
## Self-Correcting Component Auditor for Cursor AI

---

## PURPOSE

This agent acts as a visual quality gate. It is NOT called manually —
its rules are embedded into EVERY other agent so that Cursor automatically
checks for visual defects EVERY TIME it creates or modifies a component.

**The MANDATORY SELF-CHECK block is in `.cursorrules` so it runs on EVERY task.**

---

## THE PROBLEM THIS SOLVES

Common visual bugs that Cursor creates without realizing:
- Text overflowing a pill/badge/button (text longer than container)
- Cards with inconsistent heights in a grid
- Buttons that are too narrow for their label on mobile
- Icons misaligned with text
- Padding that collapses on small screens
- Line heights that cause text to overlap
- Responsive layouts that stack poorly at 420px
- Truncated text with no tooltip or fallback
- Sections with no max-width that stretch to infinity
- Z-index stacking issues (dropdowns behind other elements)

---

## RULES

The full rules (T1–T5, S1–S4, C1–C4, V1–V4 and the 6 self-checks) are in **.cursorrules**.
Refer to that file for the canonical list. Summary:

- **TEXT OVERFLOW (T1–T5):** Buttons, pills, cards, headings must handle overflow; test at 5 / 13 / 26 / 40 chars.
- **SPACING & ALIGNMENT (S1–S4):** Consistent gaps, icon+text flex alignment, grid card structure, 44px touch targets.
- **CONTAINER & LAYOUT (C1–C4):** max-w-7xl sections, no horizontal scroll, images w-full, forms responsive.
- **VISUAL CONSISTENCY (V1–V4):** CSS variables for color, consistent radius/shadows, intentional font weights.
- **SELF-CHECK PROTOCOL:** Overflow → Mobile squeeze → Grid consistency → Spacing → Color/style → Interaction.

---

## COMMON FIXES CHEATSHEET

### Problem: Text overflows a pill/badge
```tsx
// ❌ WRONG
<span className="bg-primary rounded-full px-2 py-0.5">
  {serviceArea}  // "Post-Construction Cleaning" breaks out
</span>

// ✅ FIXED
<span className="bg-primary rounded-full px-3 py-1 text-xs
                  whitespace-nowrap max-w-[200px] truncate">
  {serviceArea}
</span>

// ✅ BETTER — let it grow
<span className="bg-primary rounded-full px-3 py-1 text-xs
                  whitespace-nowrap inline-block">
  {serviceArea}
</span>
```

### Problem: Cards in grid have different heights
```tsx
// ❌ WRONG
<div className="grid grid-cols-3 gap-4">
  <div className="p-4 border rounded-lg">
    <h3>Title</h3>
    <p>Short text</p>
    <button>CTA</button>
  </div>
</div>

// ✅ FIXED
<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
  <div className="p-4 border rounded-lg flex flex-col h-full">
    <h3 className="font-bold">Title</h3>
    <p className="flex-1">Short text</p>
    <button className="mt-auto w-full">CTA</button>
  </div>
</div>
```

### Problem: Button label gets cut off on mobile
```tsx
// ❌ WRONG
<Button className="w-[150px]">
  Book Your Cleaning Now
</Button>

// ✅ FIXED
<Button className="w-full lg:w-auto whitespace-nowrap px-6 py-3">
  Book Your Cleaning Now
</Button>
```

### Problem: Icon not aligned with text
```tsx
// ❌ WRONG
<div>
  <CheckCircle />
  <span>Licensed & Insured</span>
</div>

// ✅ FIXED
<div className="flex items-center gap-2">
  <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
  <span className="text-sm">Licensed & Insured</span>
</div>
```

### Problem: Hero heading breaks awkwardly on mobile
```tsx
// ❌ WRONG
<h1 className="text-5xl font-bold">
  Professional Cleaning Services in Columbus, Ohio
</h1>

// ✅ FIXED
<h1 className="text-3xl lg:text-5xl font-extrabold leading-tight
               break-words">
  Professional Cleaning Services in Columbus, Ohio
</h1>
```

### Problem: Long neighborhood name breaks a card layout
```tsx
// ✅ FIXED (space to grow)
<div className="text-center px-3 py-2 bg-muted rounded-lg
                text-sm whitespace-nowrap">
  {neighborhood.name}
</div>

// ✅ OR if space is limited
<div className="text-center px-3 py-2 bg-muted rounded-lg
                text-xs truncate max-w-[120px]"
     title={neighborhood.name}>
  {neighborhood.name}
</div>
```

### Problem: Section stretches full width without constraint
```tsx
// ✅ FIXED
<section className="py-12 lg:py-20 bg-secondary">
  <div className="mx-auto max-w-7xl px-4 lg:px-8">
    <h2 className="text-2xl lg:text-4xl font-bold text-white mb-8">
      Why ShineUP?
    </h2>
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8">
      ...
    </div>
  </div>
</section>
```

---

## HOW TO USE THIS AGENT

### Standalone audit (existing components)

Use this prompt:

```
Read /agents/visual-qa-auditor.md.

Now audit EVERY component in src/components/ and src/app/.
For each file:
1. Run all 6 self-checks (Overflow, Mobile Squeeze, Grid, Spacing, Color, Interaction)
2. List every issue found
3. Fix each issue
4. Show me a summary of what changed and why.

Start with the components that render on the homepage.
```

### Periodic full-site audit

Run once per sprint:

```
Audit the entire ShineUP codebase for visual QA issues.

For EVERY .tsx file that renders UI:
1. Check for text overflow (T1–T5)
2. Check for spacing issues (S1–S4)
3. Check for container issues (C1–C4)
4. Check for visual consistency (V1–V4)

Output a table:
| File | Issue | Severity | Fix Applied |

Fix all HIGH severity issues. Flag MEDIUM issues for review.
Ignore LOW severity unless trivial to fix.
```

---

*Visual QA Auditor v1.0 — February 2026*
