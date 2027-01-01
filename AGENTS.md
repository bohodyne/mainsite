# Bohemian Dynamics

The Bohemian Dynamics website: one static page in Next.js (App Router), React and TypeScript. `README.md` says where things are and how to deploy.

## Commands

- `npm run dev`: run the site at http://localhost:3000
- `npm run build`: production build
- `npm run typecheck`: check types

Before you call a change done, run the build and the type check, and look at the page at phone (390px) and laptop (1440px) widths. There are no automated tests or linter.

Next.js changes often. Read the docs for the installed version in `node_modules/next/dist/docs/` before using an API you are unsure of.

## How it fits together

- Run `npm install` first if `node_modules` is missing. The build needs internet access, because `next/font` downloads the Google fonts.
- `app/layout.tsx` defines the fonts as CSS variables, and `app/globals.css` combines them into `--display` (the name), `--sans` (hero, thesis title, pull lines, results table, footer) and `--serif` (thesis reading text).
- `--sans` starts with Optima, which only Apple devices have. Others get Ysabeau Office, so a check on a Mac doesn't show what everyone sees.
- The hero is positioned from two variables on `.hero`: `--d` (ring diameter) and `--c` (its vertical center). Text in `.intro` is mostly sized in `cqw`, so it scales with the block's width. Change these variables or the block's width before adjusting individual offsets.
- Layout changes at 1080px (the blueprint moves above the thesis title) and 820px (phone hero). At 500px only the ring label changes, to 9px.
- `--accent`, the ring's purple, is only for link hover and focus.
- New animations must also be turned off in the `prefers-reduced-motion` block.

## Look

People should experience minimalism and premium. Empty space does the work, and the ring and the footer logo are the only color. Don't add colors, buttons, shadows, pop-ups, a menu or a UI library unless rānā asks. Only the ring and the small arrow move, after one fade-in on load.

## Decisions by rānā

- The ring is called "Raybow Brahmā". Its label has no period and must not attract attention: 9px on phones, just outside the ring at the lower right.
- The name is "Bohemian Dynamics." with a period, in Momo Trust Display, #1a1a1a like the ring's black. No "Inc" with the company name until the company is registered.
- The footer shows the bd. logo (`app/bd-logo.svg`) with "bd." to its right in Momo Trust Display, as tall as the logo. "PRINCIPIA QUINTESSENTIA" stands only in the footer, on two lines below the logo ("PRINCIPIA" ends where "bd." ends, "QUINTESSENTIA" runs past it), upright, without a period.
- "Open Source / Open Weights / Open Frontiers" has a line height of 0.8.
- Page text is #252525. The thesis uses three text sizes: title, pull lines and reading text.
- The verse is Bhagavad-gītā 18.32. It stands above the thesis title, below the "Thesis" label, in the wording rānā approved in `app/thesis.tsx`. Don't reword it. The Sanskrit is upright, on two lines on wide screens. The translation has no quotation marks, and the source line is right-aligned.
- The thesis mentions the data room once, in the benchmark paragraph: "All 43 ClickBench queries are in the data room."
- Don't change the thesis wording without asking.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
