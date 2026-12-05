# Oak Mediation

Next.js website for Oak Mediation & Conflict Resolution, LLC, with Scale Mediation booking for half-day and full-day mediation.

## Run locally

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` if you need to override the supplied public booking links or contact email.
3. Run `npm run dev` and open http://localhost:3000.

## Booking

The booking page embeds the supplied Scale Mediation scheduler:

https://app.scalemediation.com/embed/1b42b635-7865-4563-a363-41687bc0667b

`components/ScaleBooking.tsx` displays the calendar and handles `scale-embed-resize` messages. It checks the message origin, sending iframe, mediator ID, and height before resizing, and removes the listener when the component unmounts.

No booking environment variables or API keys are needed. Manage availability, session choices, fees, and any payment collection in Scale Mediation. Website fee labels do not configure the provider account.

## Verify and deploy

- Run `npm run build` for the production build.
- Connect the GitHub repository to Vercel and deploy the Next.js application.
- Test the embedded calendar, booking confirmations, time zones, and any enabled payment flow before accepting bookings.
- Keep `.env.local`, credentials, dependencies, and generated build folders out of Git.

Privacy and mediation confidentiality practices should match the published policy and applicable mediation agreements.
