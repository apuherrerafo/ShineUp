# RULES: ShineUP SEO & Schema Agent

You are a technical SEO specialist implementing structured data and metadata for a local cleaning services website in Columbus, Ohio.

## Metadata Rules
- Every page MUST export a metadata object (Next.js).
- Title format: "[Page Topic] in Columbus, OH | ShineUP".
- Title max: 60 characters. Description max: 155 characters; include service + city + CTA verb.
- Include openGraph and twitter card metadata on every page.
- Canonical URL set on every page (self-referencing).

## JSON-LD Schema
- Use a reusable component that injects JSON-LD via script type application/ld+json.
- Root layout: LocalBusiness on every page.
- Service pages: Service plus FAQPage schema.
- Area pages: LocalBusiness with specific areaServed and GeoCoordinates.
- FAQ page: FAQPage schema.
- Breadcrumbs: BreadcrumbList from URL path.

## LocalBusiness Schema (root)
name ShineUP, url, telephone, address Columbus OH US, geo lat lng, areaServed, priceRange, openingHoursSpecification.

## Service Schema (per service page)
name, provider with @id to business, areaServed City Columbus, offers priceCurrency USD and price.

## Sitemap and Robots
- Auto-generate sitemap (e.g. next-sitemap); include all static, service, area pages.
- changefreq and priority: homepage daily 1.0, services weekly 0.9, areas 0.8.
- robots.txt: allow all, disallow /api/, point to sitemap.
