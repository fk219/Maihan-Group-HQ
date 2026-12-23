# Maihan (Parent Group) — Maihan Holdings

> **Merged final — 23 December 2026.** This folder is the three-source merge: the DeepSeek base (structure, routing, build config, tested components) + Google AI Studio design touches (parallax hero, editorial About, museum-matte Gems/Metals spreads, velvet-onyx Approach, obsidian-and-brass Leadership frames, Journal News cards, private-client Contact folio) + cherry-picks from `_scratch-zip.zip`. Read **[MERGE-NOTES.md](MERGE-NOTES.md)** for provenance, env vars, QA results and open questions. Merged screenshots start with `docs/merge-*.png`; the previews and QA record below are the original base build's history.

Single-page website for **Maihan Holdings**, the Dubai-based parent company of Maihan Group.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form + Zod and a Resend Server Action.

> Portal record: **Clients → Maihan Group → Maihan (Parent Group)** (id `prj_mah_parent`).

![Maihan Holdings website — desktop preview](docs/preview-desktop.png)

| Editorial About | Offices and contact |
| --- | --- |
| ![About section with layered jewellery imagery](docs/preview-about.png) | ![Contact section with Dubai and Bangkok office imagery](docs/preview-contact.png) |

More previews: [leadership pending-profile card](docs/preview-leadership.png) · [mobile](docs/preview-mobile.png) · [mobile menu](docs/preview-mobile-menu.png).

## Folder structure

```
Clients/Maihan-Parent-Group/
├─ app/
│  ├─ globals.css            design tokens, base styles, focus + motion rules
│  ├─ layout.tsx             fonts, metadata, Open Graph, Organization JSON-LD
│  ├─ page.tsx               section order
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ icon.png / apple-icon.png
├─ components/
│  ├─ Navbar.tsx             transparent → solid header, full-screen mobile menu
│  ├─ MobileMenu.tsx         lazy-loaded full-screen menu (Framer Motion)
│  ├─ Hero.tsx               full-viewport hero + scroll cue
│  ├─ About.tsx
│  ├─ Companies.tsx          Maihan Group + Gems / Metals (data-driven)
│  ├─ Approach.tsx           Source · Assess · Partner
│  ├─ Leadership.tsx         1 / 2 / 3 centered grid + native <dialog> profile
│  ├─ News.tsx               3 cards from content/news.ts
│  ├─ Contact.tsx            contact details, image-topped office cards, form shell
│  ├─ DeferredContactForm.tsx loads the form JavaScript near the viewport
│  ├─ ContactForm.tsx        RHF + Zod form, honeypot, loading / success / error
│  ├─ Footer.tsx             wordmark, offices, contacts, legal links
│  ├─ SectionHeading.tsx     shared eyebrow / title / gold rule
│  └─ Reveal.tsx             progressive scroll reveal
├─ content/
│  ├─ site.ts                all section copy, contact details, image metadata
│  ├─ team.ts                leadership profiles, full bios + portraits
│  └─ news.ts                3 typed news / perspective cards
├─ lib/
│  ├─ actions/contact.ts     Server Action → Resend
│  ├─ validation.ts          shared Zod schema + typed action result
│  └─ site-url.ts            canonical URL resolution
├─ docs/
│  ├─ QA-REPORT.md           build, axe, Lighthouse and functional QA record
│  └─ preview-*.png          desktop, About, contact, leadership and mobile previews
├─ public/images/
│  ├─ logo.webp              Maihan Holdings wordmark (from Maihan codebase)
│  ├─ team/*.webp            4 leadership portraits (from Maihan codebase)
│  ├─ editorial/*.jpg        hero, About pair, divisions, Approach, News, office imagery
│  └─ og-image.jpg           1200×630 share card
├─ .env.example
├─ next.config.ts            security headers + image settings
├─ postcss.config.mjs
├─ tsconfig.json
└─ package.json
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-navy` | `#0D1B2A` | main dark sections |
| `--color-navy-deep` | `#08121E` | hero edges, leadership, footer |
| `--color-navy-mid` | `#132234` | cards, dialog |
| `--color-gold` | `#C9A84C` | accents, rules, buttons |
| `--color-gold-light` | `#E8C96A` | italic accents on navy |
| `--color-gold-dark` | `#8B6914` | italic accents on ivory |
| `--color-gold-deep` | `#6F5310` | small gold text on ivory (AA) |
| `--color-ivory` | `#F7F4EC` | light sections, primary text on navy |
| `--color-ivory-soft` | `#FBFAF6` | alternate light section, news cards |
| `--color-slate` | `#8A94A6` | muted text on navy |
| `--color-ink` | `#26313F` | headings on ivory |
| `--color-ink-soft` | `#4A5565` | body text on ivory (AA) |

**Typography** — from the Maihan codebase rather than the brief's suggested Inter body:

- Headings: **Cormorant Garamond** (`--font-cormorant`), weights 300 / 400, normal + italic, self-hosted through `next/font`.
- Body and labels: **Outfit** (`--font-outfit`), weights 400 / 500.

**Layout** — max content width `72rem`, 24 px gutters on mobile, a 12-column About split, a data-driven company card, and Source → Assess → Partner steps. Leadership uses a flex-wrap grid that resolves to 1 column on mobile, 2 on tablet and 3 on desktop, with the final row centred.

**Motion** — CSS scroll-driven reveals (`opacity` + 20 px `y`) are the progressive default, with no hidden content before JavaScript loads. Framer Motion handles the mobile-menu entrance and is code-split so it downloads only when the visitor shows intent to open the menu. The contact form is hydrated when its column approaches the viewport, keeping React Hook Form, Zod and Framer Motion out of the initial bundle. `prefers-reduced-motion: reduce` disables decorative motion; focus moves to the chosen section after mobile navigation.

## Run locally

```bash
cd "Clients/Maihan-Parent-Group"
npm install
cp .env.example .env.local   # optional for preview; required for form delivery
npm run dev                  # http://localhost:3000
```

Checks and production run:

```bash
npm run typecheck
npm run build
npm run start
```

## Environment

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | production | Canonical / OG / sitemap / robots base, e.g. `https://example.com`. If omitted on Vercel, preview uses `VERCEL_URL` and production uses `VERCEL_PROJECT_PRODUCTION_URL`; local development uses `http://localhost:3000`. |
| `RESEND_API_KEY` | for contact form | Without it the form shows a clear error and asks the visitor to email directly. |
| `CONTACT_FROM_EMAIL` | yes with Resend | Must be on a domain verified in Resend. |
| `CONTACT_TO_EMAIL` | optional | Defaults to `info@maihan-group.com`; comma-separate multiple recipients. |

## Verification

Checked against a clean production build (`next build` + `next start`) on 22 December 2026:

- **Build** — `npm run typecheck` and `npm run build` pass; all routes are static except the contact Server Action.
- **Functional QA** — 24 Playwright check groups pass on the premium build: section order, navigation, transparent → solid header, mobile overlay, focus trap/escape/focus return, inert background, leadership dialog and new pending-profile card, 1 / 2 / 3-column grids, the About image pair, city office cards, news cards, contact validation, error with pre-filled email fallback, honeypot success and reduced-motion behaviour. No horizontal overflow at 320, 360, 390, 768, 1024, 1280, 1440 or 1920 px.
- **Accessibility** — axe-core 4.14 reports **0 violations** on the default desktop/mobile page, with the mobile menu open, a leadership profile open, the contact form in validation, and the contact delivery-error state with email fallback. Manual pixel analysis of the photo-backed hero measured a worst-case text contrast of **6.62:1** across 320–1920 px widths (AA requires 4.5:1 for this copy). Text overlays on the office photographs use a navy gradient to keep the gold labels legible.
- **Lighthouse 13.9.1** — mobile Performance was **92–99 across three final runs** (typical 99), with **Accessibility 100, Best Practices 100, SEO 100**; desktop scored **100 / 100 / 100 / 100**. On the best mobile run FCP/LCP were 0.9 s, TBT 110 ms, Speed Index 0.9 s and CLS 0 on mobile throttling.
- **External services** — link destinations (`maihan-group.com` and its policy pages, both official insight links, LinkedIn) were checked and resolve. Resend delivery was not exercised because no API key or verified sender was supplied; the no-credentials error path and the honeypot success path were tested end to end.

The full record is in [docs/QA-REPORT.md](docs/QA-REPORT.md).

## Contact form

- React Hook Form + shared Zod schema validate on the client; the Server Action re-validates every field and constrains lengths, phone digits and control characters.
- A clipped `website` honeypot silently accepts bots without sending mail. User values are HTML-escaped before the email template is built, and the subject strips control characters.
- The button shows a loading state while pending, the action announces success or error in a live region, and the error still gives a direct fallback email if Resend is unavailable.
- Resend is only called on the server. No provider key is exposed to the browser.

## Content and launch notes

- **Client-facing name** — the parent brand is **Maihan Holdings**, taken from the existing Maihan codebase, live wordmark and site copy for the brief's `[NAME] Group` placeholder. The portal project / folder name used for delivery is **Maihan (Parent Group)**.
- **Dr. K** — no profile, bio or photograph for Dr. K exists in the available Maihan codebases or on the live Maihan Holdings leadership page (four founders). Raw placeholder values remain in [content/team.ts](content/team.ts), but the public card is intentionally finished as **“Dr. K — Profile to follow”** with a gold `DK` monogram and a link to the contact section — no brackets appear in the UI and no fake title, bio, email or photo is shown. When details arrive, replace the fields, add the portrait and remove `pending: true`.
- **Leadership** — the first four people, order, roles, full bios and portraits come from the Maihan codebase and match the live Maihan Holdings leadership order (Nasser Qayumi, Basir Qayumi, Gavin Opaswongkarn, Praveen Loganathan). The surname typo in the source bio for Gavin ("Opaswongkan") is corrected to match his published name.
- **News** — `content/news.ts` is the single typed source. The two dated cards link to the official Maihan Group insights published on `maihan-group.com/blog` (30 April 2026 and 15 April 2026), with their original titles, excerpts and dates. The third card is an undated original perspective on patient ownership, not a claimed announcement. Add or replace items in that file as updates are confirmed.
- **Companies** — `content/site.ts → companies` drives the section. Add another company object to show a future company; the section renders the whole list.
- **Legal links** — point to the group's existing Privacy Policy, Terms of Use and Compliance pages on `maihan-group.com` (they redirect to the current `maihanholdings.com` pages). Replace with parent-company pages if the client publishes separate policies.
- **Images** — team portraits and the wordmark are from the Maihan codebase and were re-encoded to real WebP. The About section uses a layered pair (craft in progress plus an emerald-ring macro); Dubai and Bangkok each have a city photograph in the contact section; the share card is a custom 1200×630 composition using the brand typography and hero photograph. Replace stock imagery with Maihan's own photography when it is available.
- **Contact delivery** — add `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL` in Vercel before expecting live email delivery. Until then the form follows its error state and shows the direct email fallback.

## Photography and artwork

Pexels images are used under the Pexels License (free for commercial use, no attribution required; credits are recorded for provenance). The gold-fold artwork is original procedural artwork made for this project, so it carries no third-party brand marks.

| File | Source | Credit / note |
| --- | --- | --- |
| `hero-dubai-night.jpg` | Pexels 17914739 | Atul Mohan |
| `about-loupe.jpg` | Pexels 1050321 | Andrea Piacquadio — cropped to remove visible third-party lettering |
| `about-emerald.jpg` | Pexels 36536888 | Pexels License — cropped to a 3:4 portrait detail |
| `gems-rubies.jpg` | Pexels 13307186 | Abdul Matloob |
| `approach-source.jpg` | Pexels 35451978 | Mr. Pugo |
| `approach-assess.jpg` | Pexels 5362404 | Arjivexports |
| `approach-partner.jpg` | Pexels 41675884 | thehalifa |
| `news-gemstones.jpg` | Pexels 39017189 | NEOSiAM 18+ |
| `news-perspective.jpg` | Pexels 36738857 | Sudarson Alwin |
| `office-dubai.jpg` | Pexels 13398528 | Pexels License |
| `office-bangkok.jpg` | Pexels 30161763 | Pexels License — cropped to 16:10 |
| `metals-gold-folds.jpg` / `news-metals-gold.jpg` | Original artwork | Procedural gold-fold abstract, created for this site |
| `og-image.jpg` | Original composition | Hero photograph + brand emblem/typography, rendered at 1200×630 |

## Deployment

Publicly deployed to **Vercel** under the `fk219s-projects` team:

- **Public production URL:** https://maihan-parent-group.vercel.app
- **Vercel project:** `fk219s-projects/maihan-parent-group` (`prj_UArhLbKBev2RWgRR5zpHoAOYWBLU`)
- **Latest production deployment:** `dpl_97ySjkvnLkZVczC7GJUoiEtxpNG6` — target Production, **Ready**, build duration 12 s (22 Dec 2026, 16:20 IST). Vercel assigned the first deployment to Production automatically.
- **Sharing:** SSO deployment protection was disabled for this project (`ssoProtection: null`), so the URL is publicly shareable. Git fork protection remains enabled.
- **Client inputs still worth adding in Vercel:** `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` for live Resend delivery; until then the contact form shows its error state with a clickable, pre-filled email fallback. Optionally add a custom domain, set `NEXT_PUBLIC_SITE_URL`, and redeploy.

Local production checks use `npm run build` then `npm run start`. Future deploys: `vercel --prod --scope fk219s-projects`.
