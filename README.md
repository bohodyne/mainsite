# Bohemian Dynamics

The Bohemian Dynamics website: one static page built with Next.js.

- `app/page.tsx`: the hero and the footer
- `app/thesis.tsx`: the thesis text
- `app/globals.css`: the look
- `app/layout.tsx`: fonts, page title and description

Read `AGENTS.md` before changing the look or the wording. It has the design rules and decisions.

## Run it

Needs Node.js 20.9 or later.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # check types
npm run build      # production build
npm start          # serve the production build
```

## Deploy

The site is set up to run on Vercel, with Cloudflare for DNS. Every push to `main` updates the live site, and other branches get their own preview address.

### Set up Vercel

Import this repository as a new project in a **Pro** team. The default settings work, and there are no environment variables. The free Hobby plan doesn't allow commercial use or private repositories owned by a GitHub organization.

### Connect the domain

1. If `bd.enterprises` is not on Cloudflare yet, save a copy of its DNS records and turn off DNSSEC at the registrar. Add the domain to Cloudflare and compare the records with your copy before changing the nameservers. If an email record (MX, SPF, DKIM, DMARC) is missing, mail can stop arriving.
2. In the Vercel project's domain settings, add `bd.enterprises` and `www.bd.enterprises`, and let one redirect to the other.
3. Add the DNS records Vercel shows to Cloudflare, set to **DNS only** (grey cloud). Replace only old A, AAAA or CNAME records with the same names.
4. Wait until Vercel lists both domains as valid.

Keep these records on DNS only, because Vercel has its own CDN. If you ever need Cloudflare's proxy, follow [Vercel's Cloudflare guide](https://vercel.com/kb/guide/cloudflare-with-vercel) and set SSL/TLS to **Full (strict)**, because **Flexible** causes a redirect loop.

## Fonts

- **Name:** Momo Trust Display, from Google Fonts
- **Hero, titles and footer:** Optima on Apple devices, Ysabeau Office from Google Fonts elsewhere
- **Thesis:** TeX Gyre Pagella, in `app/fonts`, under the GUST Font License

The build downloads the Google fonts, so it needs internet access. The site serves them itself, and visitors' browsers never contact Google.
