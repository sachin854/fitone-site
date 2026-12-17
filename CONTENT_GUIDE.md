# Content guide

Edit the central business values in `src/config/site.ts`; edit page content in `src/data/content.ts`.

- **Name, tagline and brand:** `site.name` and `site.tagline`.
- **Logo:** replace the temporary F1 SVG in `public/icon.svg` and update the wordmark component in `src/components/site.tsx` if the supplied logo differs.
- **Phone and WhatsApp:** set country-code digits in `site.phone` and `site.whatsapp`. The WhatsApp helper strips punctuation and validates length.
- **Address, Maps and hours:** update `address`, `city`, `mapsUrl`, coordinates, `hours`, `holidays` and `specialHolidays`.
- **Social accounts and domain:** update `social` and `domain`; sitemap and canonical metadata use the domain.
- **Programs and pricing:** update the typed `programs` and `plans` entries in `src/data/content.ts`; membership durations are configured in the client UI.
- **Trainers and certificates:** add owner-verified coach records and local portraits/certificate files before creating trainer pages. Do not copy the Stitch demo identities or certificate claims into production.
- **Gym photos and gallery:** add approved assets to `public/images/`; replace labelled photo placeholders with those local files and meaningful alt text.
- **Testimonials and offers:** only publish consented, current and substantiated material. There is no demo review data in the site.
- **SEO:** adjust metadata in `src/app/layout.tsx` and page-level metadata exports; add an approved social image in `public/`.

Run `npm run check-content` after editing the site configuration.
