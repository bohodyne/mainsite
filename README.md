# Bohemian Dynamics

The Bohemian Dynamics website: six static pages built with Next.js.

- `app/page.tsx`: Home
- `app/infinyty`, `app/poetical`, `app/thesis`, `app/principia`, `app/join`: the other pages
- `app/site-facts.ts`: contact address, open roles, imprint and other facts. Parts of the site appear only when their fact is filled in.
- `app/components`: menu, footer and shared links
- `app/globals.css`: the shared look. Styles for one page are next to that page.
- `app/layout.tsx`: fonts and the default title and description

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
- **Hero, menu, headings and footer:** Be Vietnam Pro, from Google Fonts, with the device's own interface font as the fallback
- **Reading text:** Literata, from Google Fonts, with TeX Gyre Pagella as the fallback, in `app/fonts`, under the GUST Font License
- **Thesis title and Sanskrit verse:** Cormorant Garamond, from Google Fonts
- **Headings on the two product pages:** Newsreader, from Google Fonts

The build downloads the Google fonts, so it needs internet access. The site serves them itself, and visitors' browsers never contact Google.
