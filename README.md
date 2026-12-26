# Fatemeh Mirsafian — Architectural Portfolio (فاطمه میرصفیان)

Single-page luxury bilingual (Persian `RTL` / English `LTR`) portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Replacing Sample Images

1. Place your architectural renders (`.jpg`, `.webp`, or `.png`) in `public/images/`.
2. Open [`src/data/portfolio.ts`](src/data/portfolio.ts) and update the `image` paths inside `PROJECTS` (and `PROFILE.heroImage` for the hero plate).

Recommended aspect ratios:
- Facades & vertical interiors: `3:4` (`aspect: "portrait"`)
- Villas & wide salons: `16:10` / `16:9` (`aspect: "landscape"`)
- Courtyard / balanced shots: `4:3` (`aspect: "standard"`)

## Editing Content (Bio, Projects & Contact)

All bilingual text (`fa` / `en`), contact details, and project specifications live in a single file:

- `src/data/portfolio.ts`
  - `PROFILE`: Name, tagline, biography, stats, hero image, email, phone/WhatsApp, LinkedIn, Instagram (`instagramHref`), and city.
  - `EXPERTISE`: The four architectural discipline cards.
  - `PROJECTS`: Portfolio gallery items, materials, scope, and Lightbox specs.
  - `SITE_CONFIG`: Add your **Formspree** endpoint (`formspreeEndpoint`) or **Web3Forms** key (`web3formsAccessKey`) to activate live email delivery from the contact form.

## Build & Deployment

```bash
npm run lint
npm run build
```

Deploy directly on **Vercel** with zero extra configuration.
