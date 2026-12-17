# Deployment

## Static build

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

Upload the contents of `out/`, not the source folder. Every route is exported with a trailing slash and an `index.html` file for static refresh support.

## Cloudflare Pages

- Connect the repository to Pages.
- Build command: `npm run build`.
- Build output directory: `out`.
- Framework preset: Next.js (static export) or None if the preset enables server functions.
- Add the verified domain and configure HTTPS in the Cloudflare dashboard.

## Vercel

- Import the repository.
- The included `vercel.json` runs `npm run build` and serves the generated `out/` directory.
- Vercel can serve the static export directly; no server features are required.
- A Vercel-provided `*.vercel.app` URL works without a custom domain. Add a verified custom domain in the Vercel project settings when available.

## GoDaddy cPanel

- Build locally with `npm run build`.
- Open cPanel File Manager and the domain’s `public_html/` folder.
- Upload the contents of `out/` (including nested route folders and dotfiles) into `public_html/`.
- Ensure directory index files are preserved. Turn on AutoSSL / HTTPS in cPanel and set the domain’s HTTPS redirect.

Optional Apache rule (only if the host does not serve `index.html` for directories):

```apache
DirectoryIndex index.html
Options -Indexes
```

## Traditional static hosting

Copy the contents of `out/` to the document root. Configure directory indexes to `index.html`, enable HTTPS, and serve the existing nested folders directly. Static export routes are emitted as `/route/index.html`.

## GitHub-based deployment

The included `.github/workflows/ci.yml` runs install, lint, typecheck, Vitest and a production export on pushes and pull requests. Add a hosting workflow only after choosing the destination and setting the required secrets. No automatic deploy is configured.
