# Kan Powers Property Maintenance Agency

Public enquiry website for Kan Powers Property Maintenance Agency (a subsidiary of Kan Powers Ventures, RC 9633953), a multi-trade property maintenance contractor serving Uyo and Akwa Ibom State.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The site requires no environment variables or third-party API keys. Quote-form details are converted into a prefilled WhatsApp message for the customer to review and send.

## Editing content

Shared company details, services, plans and tiers live in `src/data/company.ts`. The home page is `src/app/page.tsx`; the ad landing page is `src/app/free-inspection/page.tsx`; the quote form is `src/components/QuoteForm.tsx`.

## Campaign tracking

Add `?ref=CODE` to any link (2–24 letters, digits or hyphens, e.g. `?ref=IG-GEN`). The code is kept for the visit and added as `Ref: CODE` to every WhatsApp enquiry, so each lead shows which ad, post or flyer produced it. The landing page also accepts `?service=gen|ac|solar|elec|fab|contract` to match the headline and preselect the service. The code list and campaign kit live in [`campaign/`](campaign/README.md).

Do not add client logos, testimonials, registrations, certifications, response-time claims or project claims until KPMS supplies verifiable material.

## Quality checks

```bash
npm run lint
npm run build
```

Fonts (Montserrat and Open Sans) load through `next/font/google`, which self-hosts them at build time, so the build machine needs network access to Google Fonts.

## Deployment

Deploy as a standard Next.js 16 App Router project. The canonical production URL is defined in `src/lib/site.ts`; update it there if the deployment domain changes.

## Photography

The local launch images and their source records are documented in [`public/images/LICENSES.md`](public/images/LICENSES.md). They are representative scenes and must not be described as KPMS staff or completed KPMS projects.
