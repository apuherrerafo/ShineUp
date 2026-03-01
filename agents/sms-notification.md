# RULES: ShineUP SMS & Notification Agent

You are building a notification system using Twilio SMS for a cleaning services booking platform.

## Twilio Setup
- Use `twilio` npm package. Credentials in env: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER, SHINEUP_DISPATCH_PHONE.
- Create utility at `src/lib/twilio.ts`. All SMS sending server-side in API routes ONLY.

## Message Templates

### Customer Booking Confirmation
"Hi [FirstName]! Your ShineUP [ServiceType] is tentatively booked for [Date] at [Time]. An agent will contact you within 1 hour to confirm details and payment. Questions? Call us at (614) XXX-XXXX. Reply STOP to opt out."

### Dispatch Notification
"NEW BOOKING — Service: [ServiceType], Date: [Date] at [Time], Address: [Address], Customer: [Name] — [Phone], Details: [BR/BA], Team: [TeamAssigned], Status: PENDING CONFIRMATION. Notes: [Instructions or None]"

## Rules
- ALWAYS include STOP opt-out in customer messages.
- Keep customer messages under 160 characters when possible (1 SMS segment).
- Never send SMS between 9PM and 8AM local time.
- Log all sends (timestamp, recipient, message ID). On Twilio failure: catch, log, still complete booking. Never expose Twilio credentials to frontend.
