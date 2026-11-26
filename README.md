# Oak Mediation

Next.js website for Oak Mediation & Conflict Resolution, LLC, with Cal.com booking for half-day and full-day mediation.

## Run locally

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` if you need to override the supplied public booking links or contact email.
3. Run `npm run dev` and open http://localhost:3000.

## Booking

The booking page embeds these Cal.com events:

- Half day: https://cal.com/prabhu-radhakrishnan-mrokay/half-day-mediation-1
- Full day: https://cal.com/prabhu-radhakrishnan-mrokay/full-day-mediation

Public links are built into `components/CalBooking.tsx`, so deployments work without setting booking environment variables. Optional overrides are `NEXT_PUBLIC_CAL_HALF_DAY_URL` and `NEXT_PUBLIC_CAL_FULL_DAY_URL`. Set these before building and redeploy after changing them.

Configure event durations, availability, connected calendars, invitee questions, fees, and any payment collection in Cal.com. Website fee labels do not configure payment amounts in the provider account. No API key is required to embed public events.

## Verify and deploy

- Run `npm run build` for the production build.
- Connect the GitHub repository to Vercel and deploy the Next.js application.
- Test both event selectors, booking confirmations, time zones, and any enabled payment flow before accepting bookings.
- Keep `.env.local`, credentials, dependencies, and generated build folders out of Git.

Privacy and mediation confidentiality practices should match the published policy and applicable mediation agreements.
