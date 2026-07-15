# Kan Powers Maintenance Services

Public enquiry website for KPMS, a property maintenance and facility-support company serving Akwa Ibom State, Nigeria.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

```env
NEXT_PUBLIC_SITE_URL=https://www.kanpowers.com
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

- `NEXT_PUBLIC_SITE_URL` supplies canonical, sitemap and social metadata URLs.
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` enables the quote form. Create a free access key at [Web3Forms](https://web3forms.com/). Without it, the form displays WhatsApp, phone and email fallbacks rather than silently failing.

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

Deploy as a standard Next.js 16 App Router project. Add both environment variables in the deployment platform and replace the canonical URL if the production domain differs.

## Photography

The local launch images and their source records are documented in [`public/images/LICENSES.md`](public/images/LICENSES.md). They are representative scenes and must not be described as KPMS staff or completed KPMS projects.
