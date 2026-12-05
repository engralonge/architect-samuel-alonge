# Crystal Stairs Ltd — Website

Next.js 15 + React 19 + Tailwind CSS company website for **Crystal Stairs Ltd**, Chartered Architects, Contract Managers and Procurement Specialists, Abuja (RC 353914, est. 1999).

The site is company-focused: Arc. Samuel Akins Alonge appears as Practice Lead on the Team page.

## Pages

- `/` — hero slideshow (three featured projects), about, credentials, featured projects, services, clients, process, enquiry form
- `/projects` — sector filters (Worship, Healthcare, Public, Commercial, Residential, Design concepts); empty sectors are hidden
- `/projects/[slug]` — one page per project: overview, our role, key facts, gallery, related projects, enquiry CTA
- `/services`, `/about-us`, `/people` (Team), `/contact` (form, contact details, Google Maps embed)

## Content

- All content lives in `data/site.js` (company, contacts, credentials, clients, partners, services, projects, team).
- Project images live in `public/images/projects/<slug>/` as WebP, never upscaled past the supplied originals.
  Projects without publishable imagery render an intentional typographic card (`components/TypeCard.jsx`).
- Design concepts carry generic names with no client or location.
- Never add contract sums, bank details, CAC director/shareholder data, CVs, certificates or MoU terms.
- `app/api/contact/route.js` validates requests and returns 503 without storing or sending anything.
  The form prepares an email (to crystalstairsltd.ng@gmail.com, cc Stairways2023@gmail.com) or a WhatsApp draft.
- Regenerate the 1200x630 share image with `node scripts/generate-share-image.mjs` (needs Google Fonts access).
- The public site is [https://crystalstairsltd.com](https://crystalstairsltd.com). Canonical, Open Graph, Twitter, JSON-LD, sitemap and robots URLs all come from `siteUrl` in `lib/metadata.js`, which reads `NEXT_PUBLIC_SITE_URL` and falls back to that origin.
- Production deploys from `main` and are indexable. Preview deployments are noindex/nofollow.

## Install

```bash
npm ci
```

## Run Locally

```bash
npm run dev
```

Then open the local URL printed by Next.js, usually:

```text
http://localhost:3000
```

## Production Build

```bash
npm run build
npm run lint
npm run start
```
