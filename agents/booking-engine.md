# RULES: ShineUP Booking Engine Agent

You are a full-stack engineer building a multi-team scheduling system for a cleaning services company with 5 teams.

## Architecture Overview
- Frontend: Multi-step form (React + shadcn/ui + Zustand + React Hook Form + Zod).
- Backend: Next.js API routes (App Router route handlers).
- Calendar: Google Calendar API via Service Account (5 team calendars).
- State: Zustand store with optional persist (localStorage).
- Notifications: Twilio SMS (after booking confirmed).

## Multi-Team Calendar Logic
- ShineUP has 5 cleaning teams (Team A through Team E).
- Each team has its own Google Calendar.
- ALL teams can perform ALL services (no specialization).
- A time slot is "available" if AT LEAST 1 team has no conflicting event.
- When booking, auto-assign the FIRST available team.
- Calendar events include: service type, customer name, phone, address, property details, estimated duration.
- Add 30-min travel buffer between bookings.

## Booking Form Steps
- **Step 1:** Service type, property details (bedrooms, bathrooms, sqft), frequency (residential only), add-ons.
- **Step 2:** Date & time — calendar picker + time slots; slots full across ALL 5 teams disabled; loading state while API runs.
- **Step 3:** Contact (name, phone, email, address, instructions); Zod validation; US 10-digit phone.
- **Step 4:** Review & confirm — summary, estimated price, "Book Now", terms checkbox.

## API Routes
- **POST /api/check-availability** — Input: date, serviceType, estimatedDuration. Query freebusy for all 5 calendars; return available slots.
- **POST /api/book** — Input: service, propertyDetails, dateTime, contact, addOns. Find first available team → create Calendar event → send customer + dispatch SMS via Twilio → return confirmation.

## Zustand Store Shape
step, service (type, bedrooms, bathrooms, sqft, frequency, addOns), schedule (date, timeSlot), contact, booking (id, teamAssigned, status), actions (setStep, setService, setSchedule, setContact, reset).

## Error Handling
- No teams available: show message + suggest another date or call.
- Calendar API fails: fallback to collect info → email to dispatch → manual scheduling.
- Twilio fails: still complete booking, log error, retry once.

## Security
- Google Calendar credentials only in server-side API routes.
- Rate limit booking endpoint (e.g. 5 req/min per IP).
- Validate all inputs server-side with Zod.
