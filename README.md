# Maihan Capital

> **Merged final, renamed to Maihan Capital and live — 24 December 2026.** This folder merges the DeepSeek base build (structure, routing, build config, tested components) with the Google AI Studio design touches (parallax hero, editorial About, museum-matte Maihan Gems / Maihan Metals spreads, velvet-onyx Approach, obsidian-and-brass Leadership frames, Journal News cards, private-client Contact folio) and selected zip cherry-picks. Full provenance, QA and deployment record: **[MERGE-NOTES.md](MERGE-NOTES.md)**.

**Live production:** https://maihan-capital.vercel.app — Vercel project `fkodelabs/maihan-capital` under the **FKodeLabs** team (`fkodelabs@gmail.com` account), deployed 24 December 2026. Live screenshot: [`docs/maihan-capital-live.png`](docs/maihan-capital-live.png).

> **Pending review — not deployed (27 December 2026):** the working tree carries a total redesign ("Meridian": deep navy, silver and platinum; centred mark, serif headline and silver waves in the hero; Intro → Strategies → Approach → Leadership → Contact; gemstone and metals content removed). It has been built, QA'd and reviewed from local screenshots only. The live site has **not** been updated with it. See `DESIGN-CHANGELOG.md` (v9) and `MERGE-NOTES.md` §21.

Single-page website for **Maihan Capital**, a Dubai-based investment group. Disciplined investing for long-term growth, with services for private clients, family offices, institutions and corporates.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion (lazy mobile menu only), React Hook Form + Zod, and a Resend Server Action.

![Maihan Capital — desktop hero](docs/merge-hero.png)

| Museum-matte divisions | Velvet-onyx Approach |
| --- | --- |
| ![Maihan Gems division spread](docs/merge-companies-gems.png) | ![Approach section with engraved drawings](docs/merge-approach.png) |

| Obsidian-and-brass Leadership | Private-client Contact folio |
| --- | --- |
| ![Leadership frames](docs/merge-leadership.png) | ![Contact folio](docs/merge-contact-folio.png) |

More: [About](docs/merge-about.png) · [Maihan Metals](docs/merge-companies-metals.png) · [pending profile](docs/merge-leadership-pending.png) · [profile dialog](docs/merge-dialog.png) · [News](docs/merge-news.png) · [mobile hero](docs/merge-mobile-hero.png) · [mobile folio](docs/merge-mobile-folio.png) · [mobile menu](docs/merge-mobile-menu.png) · [404](docs/merge-404.png).

## Folder structure

```
app/
├─ globals.css            design tokens, velvet/obsidian/brass/matte/folio materials, motion
├─ layout.tsx             fonts, metadata, Open Graph, Organization JSON-LD
├─ page.tsx               section order
├─ not-found.tsx          branded 404
├─ sitemap.ts / robots.ts
├─ icon.png / apple-icon.png
components/
├─ Navbar.tsx             transparent → solid header, active-section underline, lazy mobile menu
├─ MobileMenu.tsx         full-screen menu (Framer Motion, loaded on intent)
├─ Hero.tsx               full-viewport hero, CSS parallax backdrop + scroll cue
├─ About.tsx              editorial About, drop cap, audience list, principles
├─ Companies.tsx          Maihan Capital + Maihan Gems / Maihan Metals matte spreads
├─ Approach.tsx           Source · Assess · Partner on velvet-onyx
├─ StepDrawing.tsx        engraved SVG drawings (rough / plan / pair)
├─ Leadership.tsx         1 / 2 / 3 centred grid + native <dialog> profile
├─ GemMark.tsx            small step-cut emblem ornament
├─ News.tsx               3 journal cards from content/news.ts
├─ Contact.tsx            letterhead, office cards, folio shell
├─ DeferredContactForm.tsx loads the form JavaScript near the viewport
├─ ContactForm.tsx        RHF + Zod form, honeypot, loading / success / error
├─ Footer.tsx             wordmark, offices, contacts, legal links
├─ SectionHeading.tsx / Reveal.tsx
content/
├─ site.ts                all section copy, contact details, image metadata
├─ team.ts                leadership profiles, full bios + portraits
└─ news.ts                2 dated insights + 1 undated perspective
lib/
├─ actions/contact.ts     Server Action → Resend
├─ validation.ts          shared Zod schema + typed action result
├─ use-active-section.ts  rAF-throttled active nav tracking
├─ gem-geometry.ts        step-cut geometry + drawing data
└─ site-url.ts            canonical URL resolution
public/images/
├─ logo-capital.webp      Maihan Capital wordmark (1215×516, transparent WebP)
├─ og-image-capital.jpg   1200×630 share card (Maihan Capital)
├─ team/*.webp            4 leadership portraits
└─ editorial/*.jpg        hero, About pair, divisions, News, office imagery
docs/                     merge notes screenshots, QA history
MERGE-NOTES.md            provenance, QA results, rename + deployment record
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-navy` | `#0D1B2A` | main dark sections, Company spreads |
| `--color-navy-deep` | `#08121E` | hero edges, footer |
| `--color-navy-mid` | `#132234` | raised cards |
| `--color-gold` | `#C9A84C` | accents, rules, buttons |
| `--color-gold-light` | `#E8C96A` | italic accents on navy |
| `--color-gold-dark` | `#8B6914` | italic accents / rules on ivory |
| `--color-gold-deep` | `#6F5310` | small gold text on ivory (AA) |
| `--color-ivory` | `#F7F4EC` | light sections, folio paper |
| `--color-ivory-soft` | `#FBFAF6` | alternate light surfaces, news cards |
| `--color-slate` | `#8A94A6` | muted text on navy |
| `--color-ink` | `#26313F` | headings on ivory |
| `--color-ink-soft` | `#4A5565` | body text on ivory (AA) |
| `--color-alert` | `#9A2C22` | error text on the ivory folio (AA) |

**Typography** — self-hosted via `next/font`:

- Headings: **Cormorant Garamond** (`--font-cormorant`), weights 300 / 400, normal + italic.
- Body, labels and UI: **Outfit** (`--font-outfit`), weights 400 / 500.

**Layout** — max content width `72rem`; 12-column About and Company rows; data-driven `companies` list; Leadership is a flex-wrap grid resolving to 1 / 2 / 3 columns with the final row centred.

**Motion** — CSS scroll-driven reveals, hero parallax, copy drift, gold-rule draw and Approach step drawings (draw-in via normalized `pathLength`). All guarded by `@supports` and `prefers-reduced-motion`, with complete static fallbacks and no hidden content. Framer Motion is code-split to the mobile menu only. The contact form JavaScript loads when the contact section approaches the viewport.

## Run locally

```bash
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

All values in `.env.example` are placeholders; no secrets are committed. Live email delivery needs Furqan to add real values in Vercel (never in git):

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | production | Canonical / Open Graph / sitemap / robots base. Locally defaults to `http://localhost:3000`; on Vercel falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`. Set to the production URL. |
| `RESEND_API_KEY` | for contact form | Server-side secret. Without it the form shows a clear error and a pre-filled email fallback to `info@maihan-group.com`. |
| `CONTACT_FROM_EMAIL` | with Resend | Sender on a domain verified in Resend, e.g. `Maihan Capital <website@your-verified-domain.com>`. |
| `CONTACT_TO_EMAIL` | optional | Defaults to `info@maihan-group.com`; comma-separate multiple recipients. |

## Verification

See [MERGE-NOTES.md](MERGE-NOTES.md) §8, §13 and §14 for the full record. In brief:

- `npm run typecheck` and `npm run build` pass clean (7 static routes; contact Server Action on the server).
- Playwright QA: 84/84 checks; axe-core 4.14.1: 0 violations in 9 states; Lighthouse desktop 100/100/100/100, mobile 91/100/100/100 (pre-rename build).
- After the rename to Maihan Capital: typecheck/build clean and a 21/21 browser pass confirmed title, metadata, JSON-LD, wordmark, share card and copy with no old brand names in the rendered page.
- **Live production (24 Dec 2026):** https://maihan-capital.vercel.app returned HTTP 200 with title “Maihan Capital | Dubai-Based Investment Group”, all 7 sections, 16/16 images loaded, zero old-brand strings, canonical/OG/JSON-LD/sitemap/robots on the production URL, axe-core 0 violations, no console errors or failed requests, and a working contact-form `mailto:` fallback (Resend env vars still pending). Screenshot: [`docs/maihan-capital-live.png`](docs/maihan-capital-live.png).

## Contact form

- React Hook Form + shared Zod schema validate on the client; the Server Action re-validates every field and constrains lengths, phone digits and control characters.
- A clipped `website` honeypot silently accepts bots without sending mail. User values are HTML-escaped before the email template is built, and the subject strips control characters.
- The button shows a loading state while pending; success replaces the form with a focused `role="status"` confirmation and a "Send another message" action. The error state keeps a working, pre-filled `mailto:` fallback.
- Resend is only called on the server. No provider key is exposed to the browser. Without credentials the form shows its error state.

## Content notes

- **Brand** — the site is **Maihan Capital** throughout (title/meta/OG, wordmark, JSON-LD, hero, About, company block, News intro, Contact and footer). The two divisions **Maihan Gems** and **Maihan Metals** keep their names.
- **Existing contact channels** — `info@maihan-group.com`, team email addresses, the `maihan-group.com` site/insight/policy links and the LinkedIn URL remain the live, verified channels. Replace them only when Maihan Capital's own domain/mailboxes are live.
- **Dr. K** — no profile, bio or photograph has been supplied. The public card is finished as **“Dr. K — Profile to follow”** with a gold `DK` monogram and a link to Contact; raw bracketed fields in `content/team.ts` are never rendered. When details arrive, fill the fields, add the portrait and remove `pending: true`.
- **Leadership** — Nasser Qayumi, Basir Qayumi, Gavin Opaswongkarn and Praveen Loganathan, in that order, with portraits and full bios (bios updated to Maihan Capital).
- **News** — `content/news.ts` is the single typed source. Two dated cards (30 April 2026, 15 April 2026) link to the published group insights; the third is an undated original perspective on patient ownership.
- **Companies** — `content/site.ts → companies` drives the division spreads. Maihan Capital is shown as the principal operating company with two divisions.
- **Legal links** — point to the live Privacy Policy, Terms of Use and Compliance pages on `maihan-group.com`. Replace with Maihan Capital pages if the client publishes its own.
- **Images** — portraits and emblem come from the Maihan codebase. The Maihan Capital wordmark and the 1200×630 share card were composed for this rename (emblem + original MAIHAN lettering retained; HOLDINGS replaced by CAPITAL in Outfit 600 with matching gold). Replace stock editorial photography with Maihan Capital's own when available.

## Photography and artwork

Pexels images are used under the Pexels License (free for commercial use, no attribution required; credits recorded for provenance). The gold-fold artwork is original procedural artwork made for this project.

| File | Source | Credit / note |
| --- | --- | --- |
| `hero-dubai-night.jpg` | Pexels 17914739 | Atul Mohan |
| `about-loupe.jpg` | Pexels 1050321 | Andrea Piacquadio — cropped to remove visible third-party lettering |
| `about-emerald.jpg` | Pexels 36536888 | Pexels License — cropped to a 3:4 portrait detail |
| `gems-rubies.jpg` | Pexels 13307186 | Abdul Matloob |
| `approach-source.jpg` | Pexels 35451978 | Mr. Pugo (base asset; no longer rendered) |
| `approach-assess.jpg` | Pexels 5362404 | Arjivexports (base asset; no longer rendered) |
| `approach-partner.jpg` | Pexels 41675884 | thehalifa (base asset; no longer rendered) |
| `news-gemstones.jpg` | Pexels 39017189 | NEOSiAM 18+ |
| `news-perspective.jpg` | Pexels 36738857 | Sudarson Alwin |
| `office-dubai.jpg` | Pexels 13398528 | Pexels License |
| `office-bangkok.jpg` | Pexels 30161763 | Pexels License — cropped to 16:10 |
| `metals-gold-folds.jpg` / `news-metals-gold.jpg` | Original artwork | Procedural gold-fold abstract, created for this site |
| `og-image-capital.jpg` | Original composition | Hero photograph + Maihan Capital wordmark/typography, 1200×630 |
| `logo-capital.webp` | Original brand edit | Swirl emblem + MAIHAN lettering retained; CAPITAL line composed for this site |

## Deployment

**Live in production:** https://maihan-capital.vercel.app

- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`, account id `ZZk0EpgU1C9pN48WdZa5fbuj`)
- **Team / scope:** FKodeLabs (`fkodelabs`, `team_qayi5diuutOrrd1ulwhQ1B3o`, Pro)
- **Project:** `fkodelabs/maihan-capital` (`prj_3A72YKaBqC7cvYGdRYPVmgwMOFbi`, Next.js, Node 26.x)
- **Latest production deployment (26 Dec 2026):** `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v` — hero phrase "Capital, composed for generations." and luxury UI pass, source commit `a2ff520`, account `fkodelabs@gmail.com`, live at https://maihan-capital.vercel.app. Full record: MERGE-NOTES.md §20.
- **Previous production deployments (26 Dec 2026):** `dpl_FtmFEZkNCXw9sgYhoCmB3BbLdGaP` (§19); `dpl_F9XM5u7qr7gFQFgL5MdVdVET1eQV` (§18); `dpl_13bWUqLyi5BhYQUU5CHo1jN9PdH2` (§17); `dpl_7FJ3KskgEuYDe2YmPjFuimoYYza3` (§16); `dpl_Hm5ghtf7Yo9iLmCuHv3KTKSX8xMj` (§15) — premium redesign and improvement pass, source commit `6047f15`, account `fkodelabs@gmail.com`, live at https://maihan-capital.vercel.app. Full record: MERGE-NOTES.md §15.
- **Production deployments (24 Dec 2026):**
  - `dpl_J1yzoU81JD4UT35jXin2pjJBSsLp` — current production, built after setting `NEXT_PUBLIC_SITE_URL`; alias `https://maihan-capital.vercel.app`
  - `dpl_7zixRkWfHNxAURLJg9NC5gX8kQSr` — first production deployment that created and aliased the project
- **Production env set:** `NEXT_PUBLIC_SITE_URL=https://maihan-capital.vercel.app` (Config). Canonical, Open Graph, JSON-LD, sitemap and robots use it.
- **Still needed for live email delivery:** `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` (sender verified in Resend); `CONTACT_TO_EMAIL` optional (defaults to `info@maihan-group.com`). Until added, the deployed contact form shows its error state with a working pre-filled `mailto:` fallback. Never commit secrets.

Future deploys (CLI must be logged in as `fkodelabs@gmail.com`; verify with `vercel whoami` and the dashboard email first):

```bash
vercel deploy --prod --yes --scope fkodelabs --project maihan-capital
```

The project is **not** Git-connected yet (deploys are manual CLI); connect with `vercel git connect --scope fkodelabs --project maihan-capital` only if automatic deploys are wanted. See [MERGE-NOTES.md](MERGE-NOTES.md) §13–§14 for the account-verification evidence and full deployment record.
