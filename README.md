# SimpleSign Website — Next.js Static Export

SEO-optimized marketing site for **Document Signer: SimpleSign** (iOS app by Zion Studios LLC).
Built with Next.js 15 App Router + `output: export` → pure static HTML in `out/` for Netlify / Cloudflare.

**Live:** https://simplesign.store

## Stack

- Next.js 15, React 19, TypeScript
- App Router, no client-side router needed
- Vanilla CSS (`app/globals.css`, same look as before)
- Per-page Metadata API, OG/Twitter, canonical, JSON-LD

## Commands

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static export to out/
```

## SEO features

- Pre-rendered HTML per route (no empty `#root` — crawler-friendly)
- Per-page `<title>` + `<meta description>` + canonical:
  - `/` — Sign PDFs, Scan & Backup on iPhone
  - `/privacy-policy/` — Privacy Policy
  - `/terms-of-service/` — Terms of Service
- Open Graph + Twitter large image, `theme-color`, manifest, icons
- `sitemap.xml` + `robots.txt` generated from `app/sitemap.ts` / `app/robots.ts`
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication` (iOS), `FAQPage`
- Semantic HTML: one `h1` per page, `h2/h3` hierarchy, FAQ + How-it-works sections for keywords
- Google Search Console verification preserved

## Deploy

### Netlify
- Build command: `npm run build`
- Publish directory: `out`
- `netlify.toml` already configured. Custom domain: `simplesign.store`.

### Cloudflare Pages
- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Output: `out`
- Add custom domain `simplesign.store` + enforce HTTPS.

## TODO for even better SEO

1. Create `public/og-cover.jpg` (1200×630) and switch `lib/site.ts` `ogImage` to it.
2. Add App Store screenshots / demo video with descriptive `alt` text.
3. Add blog/changelog routes later — each new `app/<slug>/page.tsx` auto-appears in sitemap.
4. Submit `https://simplesign.store/sitemap.xml` in Google Search Console.
