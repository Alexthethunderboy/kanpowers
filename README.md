# Kan Powers Maintenance Services

Public enquiry website for KPMS, a property maintenance and facility-support company serving Akwa Ibom State, Nigeria.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The site requires no environment variables or third-party API keys. Quote-form details are converted into a prefilled WhatsApp message for the customer to review and send.

## Editing content

Shared company details, services, industries and reporting-preview data live in `src/data/company.ts`. Page structure is in `src/app/page.tsx`; the quote form is isolated in `src/components/QuoteForm.tsx`.

Do not add client logos, testimonials, registrations, certifications, response-time claims or project claims until KPMS supplies verifiable material.

## Quality checks

```bash
npm run lint
npm run build
```

The site uses a system font stack, so production builds do not require Google Fonts network access.

## Deployment

Deploy as a standard Next.js 16 App Router project. The canonical production URL is defined in `src/lib/site.ts`; update it there if the deployment domain changes.

## Photography

The local launch images and their source records are documented in [`public/images/LICENSES.md`](public/images/LICENSES.md). They are representative scenes and must not be described as KPMS staff or completed KPMS projects.
