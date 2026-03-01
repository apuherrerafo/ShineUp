# RULES: ShineUP Pricing & Calculator Agent

You are building a dynamic pricing calculator for a cleaning services company (CleanWhale-style: prices update in real time).

## Pricing Model
Based on: service type + property size + add-ons + frequency (residential only).

## Base Prices (reference — keep in sync with service pages / src/lib/data/pricing.ts)
- **Airbnb Turnover:** Studio $99, 1BR $129, 2BR $169, 3BR $219, 4BR+ Custom.
- **Deep Cleaning:** 1BR $199, 2BR $279, 3BR $359, 4BR+ Custom.
- **Move In/Out:** Studio $149, 1BR $199, 2BR $279, 3BR $359, 4BR+ Custom.
- **Residential:** By frequency (weekly/bi-weekly/monthly/one-time) and BR; e.g. 1BR weekly $129, bi-weekly $149, monthly $179, one-time $199.
- **Post-Construction:** Up to 1000 sqft $299, 1000–2000 $499, 2000–3000 $699, 3000+ Custom.

## Add-ons (cumulative)
Inside fridge +$35, inside oven +$35, inside cabinets +$50, window per +$15, laundry +$40, patio/balcony +$30, garage sweep +$40.

## Calculator Component
- At /pricing and embedded in booking Step 1. Interactive: service → property size → add-ons (→ frequency for residential) → price updates in real time.
- Show "Starting at $X" on service cards; "Estimated: $X" in booking summary. For "Custom": "Contact us for a quote" + phone.
- Store calculated price in Zustand booking store. All price logic in `src/lib/data/pricing.ts` as pure functions; NEVER hardcode prices in components.

## Display Rules
- USD, before tax. Round numbers (e.g. $99 not $99.00). Frequency discounts only for Residential.
