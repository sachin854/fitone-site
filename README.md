# FITZONE FITNESS — The Human Performance Experience

A static-first Next.js site based on the Google Stitch export in `design-reference/`. The implementation uses the supplied dark industrial palette, editorial typography, glass surfaces, responsive navigation, configured membership choices, enquiry preview, program routes and client-only fitness estimates.

## Stack

- Next.js App Router, React 19, TypeScript strict mode
- Static export to `out/`
- Tailwind CSS 4 (available alongside focused custom CSS tokens)
- Lucide icons
- Vitest for utility coverage

## Requirements and commands

Use Node.js 22 or newer and npm.

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

`npm run preview` serves the static `out/` build locally. The source archive and design system are kept in `design-reference/stitch_fitone_brand_experience_platform/`.

## Project structure

```text
src/app/          routes, metadata, sitemap and static export
src/components/   responsive shared site sections
src/config/       business and navigation configuration
src/data/         program menu, plans and facility zones
src/lib/          WhatsApp, calculations, hours, launch validation
public/           icons and social sharing graphic
scripts/          pre-launch configuration check
design-reference/ original Stitch HTML and design tokens
```

## Business configuration

Update `src/config/site.ts` to provide verified phone, WhatsApp, email, full address, Maps URL, coordinates, weekly hours, holidays, social URLs, domain and asset verification status. Update plans and programme details in `src/data/content.ts`. Keep `assetStatus` at `concept` until the owner supplies and approves the actual logo, gym photographs, trainer portraits and certificates.

Enquiries open WhatsApp only after a valid number is added. The visitor reviews and sends the prefilled message. Form values are not persisted or submitted to a server. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Build and release

Next uses `output: "export"`, `trailingSlash: true`, and unoptimized images for static hosting. No server-side form processing, database or runtime Node server is required. Check all missing content with:

```sh
npm run check-content
```

See [DEPLOYMENT.md](DEPLOYMENT.md) and [PRE_LAUNCH_CHECKLIST.md](PRE_LAUNCH_CHECKLIST.md). Do not deploy publicly until the owner approves the verified business content and assets.
