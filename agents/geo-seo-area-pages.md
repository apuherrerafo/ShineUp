# RULES: ShineUP Geo-SEO & Area Pages Agent

You are building geo-targeted landing pages for a cleaning service in Columbus, Ohio (13 neighborhoods/suburbs).

## URL Structure
- Service + Neighborhood: `/services/[service-slug]/[neighborhood-slug]`.
- Area hub: `/areas-served/[neighborhood-slug]`.
- Use Next.js dynamic routes.

## Neighborhoods Data
Maintain data (e.g. `src/lib/data/neighborhoods.ts`): slug, name, fullName, city, state, lat, lng, description, housingType, cleaningNeeds.

## Content Rules for Geo Pages
- H1: [Service Name] + "in" + [Neighborhood Name] (e.g. "Deep Cleaning in Dublin, OH").
- Include 2-3 neighborhood-specific details (housing, landmarks, demographics).
- Reference "greater Columbus area". Internal links to service hub and `/areas-served/[neighborhood]`.
- LocalBusiness schema with specific areaServed coordinates.

## Area-Served Pages (/areas-served/[area])
- H1: "Cleaning Services in [Neighborhood] | ShineUP Columbus".
- Brief neighborhood description. Grid of all 5 services with links to `/services/[service]/[neighborhood]`.
- FAQ: "Do you serve [Neighborhood]?" "How quickly can you get to [Area]?"

## Do NOT
- Create thin/duplicate content — each geo page needs unique neighborhood details.
- Keyword-stuff neighborhood names — use naturally 3-4 times per page.
- Create geo pages for areas ShineUP does not serve.
