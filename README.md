# Love To Nights — Bangalore Escort Service Website

Production-ready Next.js 14 (App Router) website for **Love To Nights**, an SEO-optimized escort service site for Bangalore. Built with TypeScript and Tailwind CSS.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Google Fonts: Nunito + Playfair Display
- SEO: Metadata API, Open Graph, Twitter cards, JSON-LD, `sitemap.ts`, `robots.ts`

## Brand

| Field | Value |
| --- | --- |
| Brand | Love To Nights |
| Phone / WhatsApp | +91-9202124850 |
| Starting price | ₹3,000/hr |
| Claims | 8+ Years · 500+ Profiles · 10,000+ Clients · 4.9★ |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Production build
npm run build
npm start
```

## Project Structure

```
src/
  app/                 # App Router pages
    page.tsx           # Homepage
    locations/         # Location index + [slug] pages
    pricing/ about/ contact/ blog/
    privacy/ terms/ disclaimer/
    sitemap.ts robots.ts
  components/          # Header, Footer, ProfileCard, FAQ, CTA, etc.
  data/                # site, locations, categories, profiles, reviews, blog, pricing
  lib/                 # utils + SEO helpers
```

## Key Routes

- `/` — Homepage with all marketing/SEO sections
- `/locations` — Area + category index
- `/locations/[slug]` — Individual location & category pages (static)
- `/pricing` `/about` `/contact` `/blog` `/blog/[slug]`
- `/privacy` `/terms` `/disclaimer`
- `/sitemap.xml` `/robots.txt`

## Customization

1. Update brand details in `src/data/site.ts`
2. Add/edit areas in `src/data/locations.ts`
3. Add/edit categories in `src/data/categories.ts`
4. Set `siteConfig.url` before production deploy (used for canonical URLs & sitemap)

## Notes

- Adults 18+ only — see Disclaimer
- Floating Call + WhatsApp buttons on every page (mobile bottom bar included)
- Dark elegant theme with gold/pink accents
