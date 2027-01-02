# Bohemian Dynamics

The Bohemian Dynamics website: six static pages in Next.js (App Router), React and TypeScript. `README.md` says where things are and how to deploy.

## Commands

- `npm run dev`: run the site at http://localhost:3000
- `npm run build`: production build
- `npm run typecheck`: check types

Before you call a change done, run the build and the type check, and look at the pages you changed at phone (390px) and laptop (1440px) widths. No page may scroll sideways on a phone. There are no automated tests or linter.

Next.js changes often. Read the docs for the installed version in `node_modules/next/dist/docs/` before using an API you are unsure of.

## How it fits together

- Run `npm install` first if `node_modules` is missing. The build needs internet access, because `next/font` downloads the Google fonts.
- `app/layout.tsx` defines the fonts as CSS variables, and `app/globals.css` combines them into `--display` (the name), `--sans` (hero, menu, headings, pull lines, tables, footer), `--serif` (reading text: Literata, then TeX Gyre Pagella), `--title` (Cormorant Garamond, only for the big thesis title and the Sanskrit verse) and `--heading` (`--sans`, but Newsreader on the two product pages).
- The routes are `/`, `/infinyty`, `/poetical`, `/thesis`, `/principia` and `/join`, each in its own folder in `app/`. `/imprint` and `/privacy` come from `app/[legal]/page.tsx` and exist only while their text is in `app/site-facts.ts`. A new page also needs its own title, description and canonical address, and a line in `app/sitemap.ts`.
- `app/site-facts.ts` holds the facts only rānā can give. A part whose fact is missing (`null`, `false` or an empty list) is left out of the HTML, not hidden with CSS. Never guess a fact or put placeholder text on a page. What each one switches on:
  - `contactEmail`: "Talk to us" on Join and Infinyty, "Deploy with us" on Infinyty, "Contact" in the footer
  - `roles`: "Open roles" on Join
  - `thesisDate`: the date next to the thesis on Principia
  - `imprint`, `privacy`: the "Legal" column in the footer, and their own pages if given as text instead of an address
  - `piDoes` and `piTakes`: "Meet π" on Infinyty (needs both)
  - `muDoes` and `muNever`: "Meet µ" on Pœtical (needs both)
  - `axiomBenchIsLive`, `poeticalOneIsLive`: the links to axiombench.org and poetical.one
- The footer, menu, page header and arrow link are in `app/components/`. Home has its menu inside the hero instead of the page header.
- `app/globals.css` has the shared styles, the hero and the footer. Styles for one page are in a CSS module next to it. `.brand-infinyty` and `.brand-poetical` set the product colors as variables.
- The page browser on Pœtical (`app/poetical/page-browser.tsx`) is the only client component.
- `--sans` is Be Vietnam Pro for everyone, then the device's own interface font. The hero lines, the phone menu and "PRINCIPIA" in the footer are sized to fit its letter widths, so check them if the font changes.
- The hero is positioned from two variables on `.hero`: `--d` (ring diameter) and `--c` (its vertical center). Text in `.intro` is mostly sized in `cqw`, so it scales with the block's width. Change these variables or the block's width before adjusting individual offsets.
- Layout changes at 820px (phone layout; the blueprint moves above the thesis title). On the thesis page the section links and source notes move into the column at 1280px. At 500px only the ring label changes, to 9px.
- `--accent`, the ring's purple, is only for link hover and focus.
- The `prefers-reduced-motion` block turns off all animations and transitions, including new ones.

## Look

People should experience minimalism and premium. Empty space does the work, and on the company pages the ring and the bd. logo are the only color. The two product pages and their panels on Home use their own brand colors: Infinyty #d9d9d9 on #3d4c41, Pœtical #ffcc01 on #37383a. The footer is white on every page. The menu is small text. Don't add colors, buttons, shadows, pop-ups or a UI library unless rānā asks. Only the ring and the small arrow move, after one fade-in on load.

## Decisions by rānā

- The ring is called "Raybow Brahmā". Its label has no period and must not attract attention: 9px on phones, just outside the ring at the lower right.
- The name is "Bohemian Dynamics." with a period, in Momo Trust Display, #1a1a1a like the ring's black. No "Inc" with the company name until the company is registered.
- The footer shows the bd. logo (`app/bd-logo.svg`) with "bd." to its right in Momo Trust Display, as tall as the logo. "PRINCIPIA QUINTESSENTIA" stands only in the footer, on two lines below the logo ("PRINCIPIA" ends where "bd." ends, "QUINTESSENTIA" runs past it), upright, without a period.
- "Open Source / Open Weights / Open Frontiers" has a line height of 0.95.
- Page text is #252525. The thesis title is on three lines at every width.
- The verse is Bhagavad-gītā 18.32. It opens "Seeing Reality Right Side Up" on the thesis page, in the wording rānā approved there. Don't reword it. The whole quote is right-aligned. The Sanskrit is upright and larger than the text, in Cormorant Garamond, on two lines on wide screens. Its lines end with a danda and a double danda, typed as "|" and "||" because the site's fonts lack the Devanagari signs. The translation has no quotation marks. The source follows the translation directly, in the same paragraph, and reads "— Bhagavad-Gītā, Chapter 18, Verse 32", without Prabhupada's name.
- The thesis doesn't mention Infinyty 1. Its facts and benchmarks are on the Infinyty page.
- The site mentions the data room once, in the benchmark paragraph on the Infinyty page: "All 43 ClickBench queries are in the data room."
- The product is spelled "Infinyty". Never describe the company or its products as "memory" or "agentic memory".
- Use the product logo files in `app/brand/` as they are. Don't redraw them or replace them with text.
- Don't change the wording of the thesis or the other pages without asking.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
