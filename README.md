# Bohemian Dynamics

The Bohemian Dynamics website: one static page built with Next.js.

- `app/page.tsx`: the hero and the footer
- `app/thesis.tsx`: the thesis text
- `app/globals.css`: the look
- `app/layout.tsx`: fonts, page title and description

## Run it

Needs Node.js 20.9 or later.

```
npm install
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` and then `npm start`.

## 1. Put it on GitHub

Create an empty private repository on GitHub, without a README or .gitignore. Then run this in this folder, with your own address in the fourth line:

```
git init -b main
git add .
git commit -m "Add website"
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

## 2. Deploy to Vercel

1. Use a Vercel **Pro** team. Vercel's terms limit the free Hobby plan to personal or non-commercial use, and Hobby can't deploy a private repository owned by a GitHub organization.
2. Choose Add New, then Project, and import the repository. Vercel detects Next.js, so the default settings work. There are no environment variables.
3. Open the `vercel.app` address and check the page.

Every push to `main` now updates the live site. Pushes to other branches get their own preview address.

## 3. Connect the domain through Cloudflare

These steps use `bd.enterprises`, the address in the footer. If the site gets another domain, use that one.

1. If the domain is not on Cloudflare yet, save a copy of all its DNS records first, then add the domain in Cloudflare and compare the records it finds with your copy. Email records (MX, SPF, DKIM, DMARC) matter most: if one is missing, mail stops arriving. If DNSSEC is on, turn it off at the registrar before you change the nameservers to Cloudflare's.
2. In the Vercel project, open Settings, then Domains, and choose **Add Existing**. Add `bd.enterprises` and `www.bd.enterprises`, and let one redirect to the other.
3. Vercel shows a DNS record for each: an A record for `bd.enterprises` and a CNAME record for `www`. Add them in Cloudflare exactly as shown, set to **DNS only** (grey cloud). Replace only old A, AAAA or CNAME records with the same names.
4. Wait until Vercel lists both as valid, then open the site.

You can stop here. Vercel has its own CDN and recommends that visitors connect to it directly, with Cloudflare for DNS only.

### Optional: send traffic through Cloudflare too

Do this only after Vercel lists both domains as valid.

1. In Cloudflare, set SSL/TLS to **Full (strict)**. **Flexible** causes a redirect loop.
2. Switch the two website records to **Proxied** (orange cloud). Keep mail records on DNS only.
3. Don't redirect or cache `/.well-known/acme-challenge/*`, and don't cache `/.well-known/vercel/*`. Vercel needs them for certificates and checks.
4. Leave HTML caching off. Vercel can't clear Cloudflare's cache, so a cached page could stay old after a deployment.

## Fonts

- Optima comes with Apple devices. Other devices get Ysabeau Office, from Google Fonts.
- Momo Trust Display, for the name, is from Google Fonts.
- TeX Gyre Pagella, for the thesis, is in `app/fonts`. It is a free extension of URW Palladio, under the GUST Font License.

Next.js downloads the Google fonts during the build and serves them from the site itself, so visitors' browsers never contact Google.

## Sources

- [Vercel: terms](https://vercel.com/terms)
- [Vercel: Git and private repositories](https://vercel.com/docs/git)
- [Vercel: add a domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Vercel: Cloudflare with Vercel](https://vercel.com/kb/guide/cloudflare-with-vercel)
