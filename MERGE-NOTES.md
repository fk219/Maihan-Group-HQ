# MERGE-NOTES — Maihan (Parent Group) final merge

Working folder: `E:\FKodeLabs\Clients\maihan-group-parent-final`
Date: 23 December 2026

**Result in one line:** base structure, routing, build config and tested components kept; all seven AI Studio design touches implemented from the brief; the zip's genuinely better copy, layout ideas and gem geometry cherry-picked; production build and typecheck clean; Playwright QA **84/84**, axe-core **0 violations in 9 states**, Lighthouse **100/100/100/100 desktop** and **91/100/100/100 mobile**. Nothing deployed, no secrets added, sources and original zip untouched.

> **24 Dec 2026 update — renamed to Maihan Capital and deployed to production.** Rename/rebuild record: §13. After Furqan switched the Vercel login to **fkodelabs@gmail.com** (via Google account selection in Chrome), project **`fkodelabs/maihan-capital`** (team FKodeLabs) was created and deployed; production URL **https://maihan-capital.vercel.app**. `NEXT_PUBLIC_SITE_URL` is set in Production; Resend env vars are still needed. Full record: §14.

---

## 1. Sources

| Source | Location | Role in the merge |
| --- | --- | --- |
| **Base** | `E:\FKodeLabs\Clients\Maihan-Parent-Group` (read-only) | DeepSeek Harness build, QA passing. Kept for structure, routing, build config (`next.config.ts`, security headers, image settings, dependencies), content model, fonts/logo, tested behaviour (lazy mobile menu, deferred contact form, RHF + Zod + Resend action, native leadership dialog, footer, metadata/JSON-LD, sitemap/robots). |
| **Design donor** | Google AI Studio project "Maihna Group - Parent" — code not exported | Direction only, implemented from the brief: parallax hero, editorial About, museum-matte Maihan Gems/Metals division spreads, velvet-onyx Approach, obsidian-and-brass Leadership frames, News cards, private-client Contact folio. No runtime wiring imported. |
| **Zip** | `_scratch-zip.zip` → extracted to `_scratch-zip/` (original `D:\Downloads\premium-nextjs-group-website.zip`) | Inventory in §3. Cherry-picked copy, gem geometry/drawings, emerald-cut motif, ruled materials list, stretched-link news cards, focus-managed success state, active-section nav, branded 404. Both the zip and the `_scratch-zip/` extraction are left in place for review. |

Rules followed: only this folder was modified; source locations and the original zip were never written to; no base file was overwritten wholesale by a zip file; no deployment/publishing; no real secrets invented or committed.

---

## 2. Baseline verification (before any design change)

Ran in this folder on the seeded base copy, before editing any design file.

| Check | Result |
| --- | --- |
| `npm install --no-audit --no-fund` | Pass — `added 60 packages` (about 2 min). `node_modules` had not been copied. |
| `npm run typecheck` | **Pass** after the scratch isolation below. |
| `npm run build` (Next.js 16.5.3, Turbopack) | **Pass** — compiled in ~4.7 s, TypeScript in ~8 s; 7 static routes prerendered: `/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`. |

**One scratch-isolation fix was required before the baseline could pass, and it is not a design change:** extracting the zip in-folder put `_scratch-zip/**/*.ts(x)` inside the base `tsconfig.json` `include` globs (`**/*.ts`, `**/*.tsx`), so the first typecheck/build failed with ~180 errors coming only from `_scratch-zip` (it uses its own `@content/*` / `@/lib/*` aliases and imports `drizzle-orm`, `pg`). Adding `"_scratch-zip"` to `tsconfig.json → exclude` restored the base's own clean result. No base source code was changed for this.

Base previews in `docs/preview-*.png` and the base QA record (`docs/QA-REPORT.md`, 22 Dec 2026) were reviewed to understand the starting point.

---

## 3. Zip inventory — keep / reject per section

Scratch extraction: `_scratch-zip/` — 57 files, 113,701 bytes. **The zip is incomplete:** it has no `public/` assets and no `src/assets/CormorantGaramond-Regular.ttf`, so it cannot build as delivered (its `next/image` and OG-font imports point at missing files). Only code and copy were evaluated; no zip file replaced a base file.

| Zip area | Decision | What was taken / why rejected |
| --- | --- | --- |
| `src/lib/gem-geometry.ts` | **Kept (math + drawing data)** | Step-cut geometry: rough crystal (Source), cut plan (Assess), matched pair (Partner), plus the small step-cut mark. Ported unchanged into `lib/gem-geometry.ts`; it powers `components/StepDrawing.tsx` and `components/GemMark.tsx`. |
| Approach drawings + sticky header (`sections/approach.tsx`, `ui/drawing.tsx`) | **Kept as idea, reimplemented** | Sticky section header + ruled steps with engraved gold line drawings. Rebuilt as a server SVG with **CSS-only** scroll-driven drawing (`pathLength="1"` + dash offset) — no Framer Motion added to the bundle. Lines are complete where scroll timelines do not exist and under reduced motion. |
| `lib/use-active-section.ts` + navbar `aria-current` | **Kept as idea, hardened** | Active section gets persistent gold underline + `aria-current="location"`. The zip's IntersectionObserver (zero-height root line) missed sections on large jumps during QA; replaced with a deterministic rAF-throttled scroll/resize check (same public hook API, see §5). |
| Companies: ruled serif materials list, image-side alternation, emerald-cut `cut-*` motif | **Kept (adapted)** | Materials render as a hairline-ruled 2×2 serif catalogue ledger instead of boxed pills. The 45° cut-corner motif became the emerald-cut bevel aperture inside each museum matte. |
| `sections/about.tsx` audiences `<dl>` + audience copy | **Kept** | Four-segment "Who we serve" list + copy (Private clients / Collectors and jewellers / Institutions / Investors and partners) replaced the single base paragraph. |
| Content copy in `content/site.ts` | **Kept selectively** | About audiences (4 items), Approach step copy (3), and division descriptions (blended base + zip). See §6. Hero/headlines, news, team, contact and legal copy from base were not replaced. |
| `sections/news.tsx` stretched-link card + `news-meta.tsx` rule | **Kept (adapted)** | Whole-card click target via `::after` stretched link, category/date rule, card index tab, hover zoom, keyboard focus ring on the card. Base `content/news.ts` and its real dated insights were kept. |
| `team-card.tsx` two-pane profile dialog | **Kept as layout** | Portrait-left / bio-right dialog, full-height desktop with scrollable bio panel and full-width mobile portrait banner. Adapted into base `Leadership.tsx`, keeping base's open/close logic, scroll lock, Escape/backdrop close and focus return. |
| `contact-form.tsx` behaviours | **Kept as behaviours** | Focus moves to the confirmation heading; "Send another message" restores the form and focuses Name; `method="post"` guard. Base RHF + Zod + Resend action, field-level errors, honeypot and pre-filled mailto fallback kept (richer than zip). No Framer Motion `AnimatePresence` added. |
| `app/not-found.tsx` | **Kept (adapted)** | Branded 404 using base tokens, official logo and copy from zip; base otherwise ships Next's default. |
| `.gitignore` | **Kept** | Protects `.env*` except `.env.example`, ignores `_scratch-zip*`. (Base folder had one; it was not seeded here.) |
| `content/news.ts` + `/news/[slug]` route | **Rejected** | Draft posts dated `[DATE]`; base links two real published Maihan Group insights plus one clearly labelled original perspective on the validated single page. |
| `content/legal.ts` + `/legal/[slug]` route | **Rejected** | Draft legal text with bracketed placeholders (`[DRAFT FOR LEGAL REVIEW]`, `[JURISDICTION]`, …). Base links the group's live policy pages. Flagged in §10. |
| `content/team.ts` (zip) | **Rejected** | Base has richer bios, quotes and the finished "Dr. K — Profile to follow" pending state; zip shows raw bracketed placeholders. |
| Hero / Contact / section copy (`[NAME]` group) | **Rejected** | Zip uses `[NAME]` placeholder brand throughout; base headlines/copy were validated and kept. |
| `src/db/*`, `lib/enquiries.ts`, `api/health`, Drizzle/pg/dotenv deps | **Rejected** | Optional Postgres backup of enquiries adds dependencies and env surface for no requested benefit. Base Resend action is enough. |
| `opengraph-image.tsx` | **Rejected** | Imports the missing font/image files; base already ships a rendered 1200×630 `og-image.jpg` wired into metadata. |
| `layout/logo.tsx`, `app/icon.svg` | **Rejected** | Zip's stand-in gem emblem would replace the official Maihan Holdings wordmark and icons. Only small decorative GemMark accents use the geometry. |
| `app/fonts.ts` (Inter) | **Rejected** | Base uses Cormorant Garamond + Outfit to match the live Maihan site. |
| zip `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs` | **Rejected** | Keep base Next 16.5.3, dependency set, tsconfig and stronger security headers (CSP, X-Frame-Options etc.). No lint toolchain added. |
| zip `site-url.ts`, `structured-data.ts`, `contact-schema.ts`, `tel.ts`, `placeholder.ts`, `format-date.ts` | **Rejected** | Base equivalents are equal or stronger (base `site-url.ts` handles Vercel prod/preview hosts; base JSON-LD richer). |
| zip `motion-provider.tsx`, `hairline.tsx`, `drawing.tsx`, `modal.tsx`, `mobile-menu.tsx` | **Rejected** | Runtime wiring / Framer Motion on the main bundle; replaced by CSS-only variants or base's tested components. |

---

## 4. Design touches from the AI Studio donor — section by section

All seven requested touches are implemented. Shared materials live in `app/globals.css` (tokens and rules): warm paper grain, velvet-onyx, obsidian, brass gradient frames, museum matte, emerald-cut clip-path aperture, paper folio with fold — all CSS-only.

| Section | Donor touch | What was implemented |
| --- | --- | --- |
| **Hero** (`components/Hero.tsx`) | Parallax hero | `.hero-media` is an oversized backdrop (`inset: -7% 0`) with a CSS scroll-driven parallax (`translate3d -4.5% → +5.5%`, `scale 1.05 → 1.10`) tied to `scroll(root block)` over `0–100svh`; copy drifts/fades slightly, scroll cue fades. Pure CSS: no JS added, no content hidden, static fallback when scroll timelines are unsupported, disabled under reduced motion. Base text, overlays (kept for contrast), single `h1` and scroll cue retained. |
| **About** (`components/About.tsx`) | Editorial About | Magazine masthead (title left, large serif lead paragraph right); layered photo essay (main 4:3 + emerald detail) with an offset gold hairline frame; body copy with serif drop cap; "Our vision" pull-quote in an italic serif block; hairline; "Who we serve" label column with GemMark ornament beside a ruled 2×2 audience `<dl>` (zip copy); numbered principles row. Base imagery and captions kept. |
| **Divisions** (`components/Companies.tsx`) | Museum-matte Maihan Gems/Metals division spreads | Gallery-entrance company header with brass rule and the official external link; two stacked warm-matte boards (paper grain, inner hairline rule, soft shadow). Each board is an emerald-cut bevel aperture (nested 45° clip-paths, 10px matte bevel) holding the division photograph, paired with a museum-label column: "Division 01/02", large serif name, gold rule, description, and a hairline-ruled 2×2 serif catalogue of materials with small index numerals. The second board alternates the image to the right. |
| **Approach** (`components/Approach.tsx`) | Velvet-onyx Approach | Section ground switched to a deep velvet-onyx material (near-black base, soft warm/cool sheen, faint grain). Sticky left header with gold rule + GemMark; right column holds three steps separated by brass hairlines. Each step shows an engraved gold step-cut line drawing inside an obsidian "engraving panel": rough crystal → cut plan with axes → matched pair (zip geometry). Gold lines draw in on scroll via CSS view timelines (static complete elsewhere); number, title and zip step copy alongside. No Framer Motion; no base photos rendered here. |
| **Leadership** (`components/Leadership.tsx`) | Obsidian-and-brass frames | Obsidian section ground; each card is a brass-gradient hairline frame (padding-box obsidian over border-box brass gradient) with an inner brass hairline, obsidian portrait plate, brass bar above the name, brass footer rule, hover brass glow. Preserves the base 1 / 2 / 3 flex-wrap grid. The pending Dr. K card shows a large brass step-cut wireframe with the `DK` serif monogram, "Photo to follow", "Profile to follow" copy and "Contact the group" link. Profile dialog restyled as a brass-bordered obsidian two-pane spread: portrait left, scrollable bio right with quote, close button fixed top-right and a bottom "Close profile" button; full-width banner on mobile. Base dialog behaviour (native `showModal`, scroll lock, Escape/backdrop, focus-return to opener) kept. |
| **News** (`components/News.tsx`) | News cards | Editorial journal cards: 3:2 image with slow zoom on hover and index tab ("01/02/03"), category/date rule (dates preserved: 30 April 2026, 15 April 2026; perspective undated), serif title, excerpt, CTA line. Entire card is clickable through a stretched link on the title (external cards keep `target="_blank" rel="noopener noreferrer"` + SR note; the perspective card links to `#approach`). Card lift + border/shadow hover; whole-card keyboard focus ring (`.journal-card:has(a:focus-visible)`) because the link itself uses `outline-none`. |
| **Contact** (`components/Contact.tsx`, `DeferredContactForm.tsx`, `ContactForm.tsx`) | Private-client Contact folio | Deep navy contact ground. Left letterhead keeps the base direct email, LinkedIn, office cards with city photographs and adds a small GemMark beside "Reach us directly". Right is an ivory **paper folio sheet**: inner hairline frame, folded top-right corner, grain, masthead ("Maihan Holdings" with GemMark + "Contact"), then the enquiry form restyled for paper — gold-deep labels, ruled navy-underlined fields with navy focus underline, navy submit button, alert-red errors with AA contrast, privacy note. Form JS still loads lazily on viewport approach with a paper-toned skeleton and noscript fallback. On success the form is replaced by a focused `role="status"` confirmation panel ("Message received") with "Send another message", which restores the empty form and focuses Name. Delivery error keeps the base pre-filled mailto fallback. |
| **Navigation** (`components/Navbar.tsx`, `lib/use-active-section.ts`) | (zip UX pick) | Desktop nav now tracks the section at 45% viewport height and shows a persistent gold underline with `aria-current="location"`. Implemented with a rAF-throttled scroll/resize rect check after the zip's IntersectionObserver proved unreliable on programmatic jumps. Base lazy `MobileMenu` unchanged. |
| **404** (`app/not-found.tsx`) | (zip pick) | Branded ivory-free velvet page with official logo link, GemMark, "404", "This page does not exist", copy and "Go to the home page" button. |

---

## 5. Key implementation decisions

- **No new runtime dependencies.** `package.json` / `package-lock.json` are byte-identical to base. No Framer Motion on the critical path (still lazy-loaded only by the mobile menu). All new motion (hero parallax, copy drift, gold-rule draw, step-drawing draw-in, facet glow) is CSS `animation-timeline` guarded by `@supports` and `prefers-reduced-motion: no-preference`, with complete static fallbacks.
- **Server-first.** `Hero`, `About`, `Companies`, `Approach` stay server components. New `StepDrawing` and `GemMark` are server SVG. Only `Navbar` (existing client), `Leadership` (existing client) and the lazily loaded form are client.
- **Contrast of new materials.** Alert red token `--color-alert: #9a2c22` for text on ivory; gold-deep for small labels on paper; form focus indicator switched to navy underline on paper (was gold on navy in base); placeholders `#5f6875`. axe-core found 0 violations in 9 states (see §8).
- **Grain calibration.** First render of the dark grounds was washed out by the light grain layer (measured RGB ≈ 43,42,40 on velvet instead of near-black); grain alpha was reduced ~3.5× and the radial sheens toned down so velvet-onyx/obsidian read deep black with a subtle texture, while paper grain stays visible.
- **Active nav tracking.** The zip's zero-height IntersectionObserver root line missed sections when scrolling jumped large distances; the replacement reads the six section rects once per animation frame on scroll/resize (and on mount), which passed all six section checks.
- **Dialog focus behaviour.** Kept base's native `<dialog>` state machine (`showModal`, body overflow lock, `close` event → focus opener, backdrop click). Restyled only.
- **Contact form.** Base deferred loader, RHF + Zod, server action, field-level server errors, honeypot, error-clears-on-edit and prefilled mailto fallback remain. Added from zip: focus moves to the confirmation heading, "Send another message" loop, `method="post"`. New copy strings added in `content/site.ts`: `contact.sendAnother`, `site.notFound`.
- **Config edits.** `tsconfig.json` only gained `"_scratch-zip"` in `exclude` (scratch isolation, §2). `next.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `app/robots.ts` untouched.
- **Approach images now unused.** The three base Approach photos (`public/images/editorial/approach-{source,assess,partner}.jpg`) are no longer rendered (engraved drawings instead). They remain in `public/` and in the base README credits; not deleted.

---

## 6. Content decisions and changes (`content/site.ts` only)

| Item | Change | Source |
| --- | --- | --- |
| Hero, metadata, nav, contact intro/labels, footer, legal links | Unchanged from base | Base |
| About "Who we serve" | Single paragraph replaced by 4 audience entries (`audiences`) with name + text; label `Who we serve` kept | Zip copy |
| About title/paragraphs/vision/principles/images/captions | Unchanged | Base |
| Approach steps | Copy replaced with tighter, provenance-specific zip text; new `drawing: 'rough' \| 'plan' \| 'pair'` field; old `image` field removed from the type | Zip copy + geometry |
| Maihan Gems description | "Rare coloured gemstones and diamonds, chosen for origin, colour and character — supplied with a record of where they came from." | Base + zip blended |
| Maihan Metals description | "Precious metals of verified purity for private and institutional holdings, supplied with full documentation and secure delivery." | Base + zip blended |
| Companies section heading/intro, company name/role/description/link | Unchanged | Base |
| Leadership data (`content/team.ts`) | Unchanged — 4 profiles + Dr. K pending state (no brackets in UI) | Base |
| News (`content/news.ts`) | Unchanged — 2 dated official insights + 1 undated perspective | Base |
| Contact `sendAnother` | Added: "Send another message" | New UI label |
| `notFound` | Added: title/heading/text/action | Zip copy |
| Legal links | Unchanged — point to live `maihan-group.com/privacy|terms|compliance` | Base |

No new factual claims about the company were invented. The visible page contains no square-bracket placeholders, lorem ipsum, `undefined`/`NaN`, TODO or "placeholder" text (tested, §8).

---

## 7. Environment variables and secrets

**No real secrets were written anywhere in this folder.** `.env.example` was created containing placeholders/blanks only; `.env*` is git-ignored (`.gitignore`), with `.env.example` whitelisted. No `.env.local` exists. No database env was added because the DB archive was rejected.

| Variable | Type | Behaviour without it | Action for Furqan |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL (not a secret) | Local: `http://localhost:3000`; Vercel: falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`. | **Supply** the final production origin (e.g. custom domain or the Vercel production URL) before launch so canonical, OG, sitemap and robots use it. |
| `RESEND_API_KEY` | **Secret** | Contact form shows its delivery-error state with a working, pre-filled email fallback to `info@maihan-group.com`. | **Furqan must supply** a real Resend API key (server-side env var on Vercel). |
| `CONTACT_FROM_EMAIL` | Config (sender identity) | Same error fallback path. | **Furqan must supply** a sender on a domain **verified in Resend**, e.g. `Maihan Holdings <website@your-verified-domain.com>` (placeholder in `.env.example`). |
| `CONTACT_TO_EMAIL` | Config | Defaults to `info@maihan-group.com` (comma-separated allowed). | Optional: confirm or change the recipient list. |

`.env.example` contents (all placeholders):

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_FROM_EMAIL="Maihan Holdings <website@your-verified-domain.com>"
CONTACT_TO_EMAIL=info@maihan-group.com
```

Live Resend delivery was **not** exercised because no key/sender is configured (deliberately). The no-credentials error state and the honeypot success state were both tested end to end.

---

## 8. QA results (merged final)

### Build and type safety
- `npm run typecheck` — **clean** (exit 0).
- `npm run build` — **clean**; Next.js 16.5.3 (Turbopack), compiled in ~2.2 s, TypeScript clean, 7 static routes: `/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`. Contact Server Action present at runtime.
- Zero new dependencies; `package.json` / `package-lock.json` identical to base.

### Automated browser QA
Playwright 1.65.1 driving system Chrome against `next start` (production build). Harness lived in the temp folder, not shipped. Final run: **84/84 checks passed**.

| Area | Checks (all passed) |
| --- | --- |
| Metadata & structure | Title, description, canonical, OG image, parsed Organization JSON-LD (subOrganization + 2 addresses), exactly one `h1`, section order (`top, about, companies, approach, leadership, news, contact`), footer after main, skip link. |
| Content hygiene | No bracketed placeholders / lorem / undefined / NaN / TODO / FIXME / "placeholder" text; all in-page anchors resolve; all `_blank` links carry `noopener`; mailto/tel well-formed; no empty `#` links; every image has alt text. |
| Images | All **16 `<img>`** load with naturalWidth > 0 when scrolled into view (hero 1, About 2, Gems/Metals 2, leadership portraits 4, news 3, offices 2, logos 2). Three inline SVG Approach drawings render (7/6/8 drawn paths). |
| Header & nav | Transparent at top → solid after scroll; active link with `aria-current="location"` correct at all 6 sections; mobile menu button ↔ desktop nav switch exactly at 1024 px. |
| Hero | `h1` visible, parallax media loaded, scroll cue to `#about`. |
| About | 4 audiences, 3 principles, 2 images loaded, caption, vision quote, drop-cap paragraph. |
| Companies | 2 matte boards with emerald-cut `clip-path` apertures; Maihan Gems / Maihan Metals; all 8 materials; external link `_blank` + `noopener` + SR new-tab note; images loaded. |
| Approach | `velvet-onyx` ground; Source / Assess / Partner; 3 engraved SVG drawings with base + gold paths, 207 px rendered height; geometry from zip. |
| Leadership | 5 brass-framed cards in order; 4 portraits loaded with "Portrait of …" alts; pending "Dr. K" card with "Profile to follow", "Photo to follow", "Contact the group", no brackets. Dialog: opens modal, labelled, focus inside, scroll locked; Escape closes and returns focus to opener; backdrop click closes and returns focus; second profile shows quote + scrollable bio; bottom "Close profile" closes and returns focus. |
| News | 3 cards; two dated (30 April 2026, 15 April 2026) + undated perspective; external cards `_blank` + `noopener`; stretched link covers excerpt (elementFromPoint → anchor); clicking card body follows to `#approach` and updates active nav; keyboard 22nd Tab reaches third card and draws 2px navy focus ring. |
| Contact | Folio sheet + masthead; 2 office cards with images; labels wired; empty submit → 4 field errors with `aria-invalid`/`aria-describedby`; invalid values → specific messages; valid submit without env → `role="alert"` + prefilled `mailto:info@maihan-group.com` containing name/email/phone/message; error clears on edit; honeypot submit → success panel, focus on heading, form removed; "Send another message" → empty form focused on Name; folio fits 390 px without clipping. |
| Mobile menu | Opens with focus moved in, `main`/`footer` inert, body scroll locked, `aria-expanded`; Escape closes, restores focus to toggle, clears inert; link to `#approach` closes menu, moves focus to the section, scrolls; overlay fits. |
| Responsive | No horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920 px; correct nav mode each width. |
| Reduced motion | Scroll-driven/draw animations disabled, all content visible (reveals opacity 1, drawing stroke-dasharray none). |
| 404 | `/no-such-page` → HTTP 404, title "Page not found | Maihan Holdings", heading, logo link + "Go to the home page" link. |
| Console/network | No console errors; no failed network requests across all flows. |

### Accessibility — axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A + AA tags)
**0 violations in all 9 scanned states:** desktop default, desktop profile dialog open, desktop contact validation errors, desktop contact delivery error, desktop contact success, mobile default, mobile menu open, mobile dialog open, 404 page.

### Lighthouse (local production build, single run each, shared machine)
| Mode | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop | **100** | 100 | 100 | 100 |
| Mobile | **91** | 100 | 100 | 100 |

Mobile metrics: FCP 1.1 s, LCP 1.1 s, TBT 382 ms, Speed Index 1.46 s, CLS 0. Base QA recorded mobile performance 92–99 across three runs (TBT 110–350 ms); the 91 here is a single run and still above the 90 target — re-run Lighthouse after any further content/CSS edits.

### Robustness notes
- In headless Chrome, first-time section jumps initially showed delayed main-thread frames from cold image optimize/decode; a second pass had zero long tasks, and all image/loading checks passed.
- QA harness corrections were made during the run (test selectors/regex/click coordinates/tab count); the only product change prompted by QA was adding the keyboard focus ring to News cards.

---

## 9. File changes

**Added**
- `lib/gem-geometry.ts` — step-cut geometry + rough/plan/pair drawing data (zip).
- `components/StepDrawing.tsx` — server SVG Approach drawings with CSS scroll-driven drawing.
- `components/GemMark.tsx` — small step-cut emblem ornament.
- `lib/use-active-section.ts` — active section hook (deterministic rAF scroll/resize check).
- `app/not-found.tsx` — branded 404 page.
- `.env.example` — placeholder env only.
- `.gitignore` — ignores `.env*` except `.env.example`, plus `_scratch-zip*`.
- `MERGE-NOTES.md` — this file.
- `docs/merge-*.png` — 14 screenshots of the merged build (desktop hero/About/Gems/Metals/Approach/Leadership/pending/dialog/News/folio/404 + mobile hero/folio/menu). Base `docs/preview-*.png` and `docs/QA-REPORT.md` left untouched as base history.

**Modified**
- `app/globals.css` — new materials/rules (velvet-onyx, obsidian, brass, matte, folio, emerald aperture, grain), hero parallax, step drawing, paper form fields, news focus ring, dialog; base tokens kept + `--color-alert`.
- `components/Hero.tsx` — parallax media wrapper, drifting copy/cue.
- `components/About.tsx` — editorial layout, drop cap, audience `<dl>`, numbered principles.
- `components/Companies.tsx` — museum-matte spreads.
- `components/Approach.tsx` — velvet-onyx + engraved drawings.
- `components/Leadership.tsx` — brass/obsidian cards, GemMark pending plate, two-pane dialog.
- `components/News.tsx` — journal cards with stretched links.
- `components/Contact.tsx` — contact ground, letterhead GemMark.
- `components/DeferredContactForm.tsx` — folio sheet, paper skeleton.
- `components/ContactForm.tsx` — paper form, focus-managed success panel, send-another loop, `method="post"`.
- `components/Navbar.tsx` — active-section underline + `aria-current`.
- `content/site.ts` — audiences, Approach copy/drawing keys, division descriptions, `sendAnother`, `notFound`.
- `tsconfig.json` — exclude `_scratch-zip` (scratch isolation).
- `README.md` — pointer note at top to this file / merged previews (base content otherwise intact).

**Deleted:** none.

**Verified byte-identical to base:** `package.json`, `package-lock.json`, `next.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `components/Footer.tsx`, `components/MobileMenu.tsx`, `components/Reveal.tsx`, `components/SectionHeading.tsx`, `content/news.ts`, `content/team.ts`, `lib/validation.ts`, `lib/site-url.ts`, `lib/actions/contact.ts`, `docs/QA-REPORT.md`, plus all `public/` assets and base `docs/preview-*.png`.

**Left for review:** `_scratch-zip.zip` (122,477 bytes, untouched) and `_scratch-zip/` (57 files, untouched since extraction).

---

## 10. Open questions / Furqan supply list

1. **Resend & sender (must have before relying on the form):** supply `RESEND_API_KEY` and a `CONTACT_FROM_EMAIL` on a domain verified in Resend; confirm `CONTACT_TO_EMAIL` (defaults to `info@maihan-group.com`). Then send a live test message from the deployed form.
2. **Production site URL:** set `NEXT_PUBLIC_SITE_URL` (custom domain or final Vercel production URL) before launch; canonical/OG/sitemap currently resolve from env or localhost.
3. **Dr. K profile:** still pending in `content/team.ts` (raw bracketed fields are not rendered publicly; card shows Dr. K / Profile to follow). Supply full name, title, email, bio, quote (optional) and portrait, then remove `pending: true`.
4. **Legal pages:** the zip's own Privacy/Terms drafts need entity name, jurisdiction, retention period, liability wording and counsel review. Not shipped. Base footer links to the group's existing `maihan-group.com` policy pages — confirm this is acceptable for the parent site or commission parent-specific pages.
5. **Copy approval for cherry-picks:** confirm the zip-derived wording for the 4 audiences, 3 Approach steps and blended division descriptions (all factual, sourced from the zip's copy for the same client).
6. **Approach photography:** the three base Approach stock photos are no longer displayed; confirm retiring them (can be deleted from `public/` later) or whether they should be reintroduced alongside the drawings.
7. **Unused zip options:** optional Postgres enquiry backup, news detail routes and legal routes were deliberately not migrated; say if any are wanted.
8. **Deployment:** not performed. Deploying will need the env vars above; base README lists the existing Vercel project/URL for reference only and its deployment notes predate this merge.

---

## 11. Review artifacts

- Screenshots of merged build: `docs/merge-hero.png`, `merge-about.png`, `merge-companies-gems.png`, `merge-companies-metals.png`, `merge-approach.png`, `merge-leadership.png`, `merge-leadership-pending.png`, `merge-dialog.png`, `merge-news.png`, `merge-contact-folio.png`, `merge-mobile-hero.png`, `merge-mobile-folio.png`, `merge-mobile-menu.png`, `merge-404.png`.
- Zip for review: `_scratch-zip.zip`; extracted inventory: `_scratch-zip/` (not linked or imported by the app, excluded from `tsconfig.json`, git-ignored).
- Base reference copy (read-only): `E:\FKodeLabs\Clients\Maihan-Parent-Group`.

---

## 12. Production cleanup — 23 Dec 2026 (afternoon)

- `_scratch-zip/` and `_scratch-zip.zip` removed from this final project (moved to Recycle Bin, recoverable). Original zip remains untouched at `D:\Downloads\premium-nextjs-group-website.zip`.
- `.gitignore` scratch entries removed; `.env*` (except `.env.example`), `node_modules`, `.next` remain ignored. `.env.example` verified placeholders-only; no `.env.local`, no real secrets.
- `tsconfig.json` still excludes `_scratch-zip` (harmless now that scratch is gone; left as-is).
- No lint script is configured in `package.json` (scripts: dev/build/start/typecheck); no lint toolchain added.
- Final typecheck/build evidence is §8 (clean, post-merge, pre-cleanup). Post-cleanup re-run pending OpenCode foreground access — scratch was excluded from tsconfig and not imported by the app, so removal cannot affect the build, but re-run `npm run typecheck && npm run build` before deploy to confirm.
- **Production-ready verdict:** code/QA ready to deploy once Furqan supplies env vars (§7/§10) and approves copy/legal/Dr. K items. Not deployed.

---

## 13. Rename to Maihan Capital + Vercel deployment record — 24 December 2026

> **Status note:** §13.3–§13.5 record the first account check, where deployment was blocked because the CLI/browser Vercel session belonged to `furqank219@gmail.com`. That block was resolved the same day after Furqan authorized switching via the Chrome `fkodelabs@gmail.com` Google session — see **§14** for the completed deployment and live verification.

### 13.1 Rename executed (site-facing brand → "Maihan Capital"; divisions kept)

- **Site name / metadata:** `site.name = 'Maihan Capital'`; metadata title **"Maihan Capital | Dubai-Based Investment Group"** (also used for Open Graph, Twitter, `application-name` and title template); description rewritten around Maihan Capital and its two divisions; keywords updated. `site.parentOf` removed.
- **JSON-LD (`app/layout.tsx`):** Organization `name` = Maihan Capital, description/logo/email updated via `site`; `subOrganization` is now the two divisions — **Maihan Gems** and **Maihan Metals** (no self-referencing parent/child).
- **Wordmark (`public/images/logo-capital.webp`, 1215×516, transparent WebP, 126,372 bytes):** the official swirl emblem and MAIHAN lettering were kept; the HOLDINGS line was replaced in the same position, cap height and gold (#b69341) with **CAPITAL** set in Outfit 600, 10px tracking (matched to the original 389×50 HOLDINGS line). Superseded `public/images/logo.webp` removed. New filename also busts the Next.js image-optimizer cache (a local stale-cache render showed the old logo under the same URL until renamed). `site.logo.alt = 'Maihan Capital'`, Navbar/Footer/404 updated automatically via `site.logo`.
- **Share card (`public/images/og-image-capital.jpg`, 1200×630, 133,715 bytes):** recomposed with the new wordmark, eyebrow "MAIHAN CAPITAL", top-right "DUBAI · BANGKOK", headline, tagline and "MAIHAN CAPITAL" brandline. `metadata.openGraph.images` / `twitter.images` point to the new filename. Superseded `og-image.jpg` removed.
- **Copy (`content/site.ts`):** hero eyebrow "Dubai · Investment Group" and subtext "The Dubai-based group behind Maihan Gems and Maihan Metals — one standard across every enterprise."; About lead "Maihan Capital is a Dubai-based group. We hold, guide and grow a small family of businesses…"; Companies intro "Maihan Capital buys, sells and advises in tangible assets. Its two divisions, Maihan Gems and Maihan Metals, share one standard."; company block `id: 'maihan-capital'`, name Maihan Capital, role Principal operating company, description reframed; News intro "Recent insights on gemstones and precious metals…"; enquiry email intro "New enquiry from the Maihan Capital website"; footer blurb "The Dubai-based group behind Maihan Gems and Maihan Metals."; footer link label "Visit maihan-group.com". No "Maihan Holdings", "Maihan Group", "Maihna Group", "Maihan HQ" or "Maihan Parent Group" remains in site-facing copy.
- **Team bios (`content/team.ts`):** Nasser Qayumi "founded Maihan Capital…" / "Maihan Capital, a founder-led enterprise…"; Praveen Loganathan "leads Maihan Capital's digital strategy…". Portraits/roles/order unchanged; Dr. K pending state unchanged.
- **Kept as-is (per instruction / real channels):** division names **Maihan Gems** and **Maihan Metals**; real contact channels that still live on the group's existing domain — `info@maihan-group.com`, team mailboxes, `https://www.maihan-group.com` (+ `/blog` insight links and `/privacy`, `/terms`, `/compliance`), LinkedIn `linkedin.com/company/maihan-group/`; addresses, phones, hero headline, news items, legal link labels. These are domains/addresses, not the site-facing brand; replace only when Maihan Capital's own domain and mailboxes exist.
- **Project metadata:** `package.json` name `maihan-capital`; `package-lock.json` top-level and root package names updated to match. `.env.example` sender placeholder now `Maihan Capital <website@your-verified-domain.com>` (still a placeholder; no secrets).
- **README.md:** rewritten for Maihan Capital (current brand, new logo/OG filenames, design materials, env, QA pointer, deployment status). No old brand names remain in README (only `maihan-group.com` domains).
- **Screenshots:** all 14 `docs/merge-*.png` regenerated from the renamed production build (new wordmark/copy visible). The older `docs/preview-*.png` and `docs/QA-REPORT.md` are untouched historical base-build artifacts and still show the previous brand; they are no longer referenced from README.
- **Unchanged:** icons `app/icon.png` and `app/apple-icon.png` are emblem-only (no wordmark) and remain valid. Routing, build config, dependencies, middleware/headers, security config untouched.

### 13.2 Verification (renamed build)

- `npm run typecheck` — **clean** (exit 0).
- `npm run build` (Next.js 16.5.3, Turbopack) — **clean**; 7 static routes: `/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`. Package reported as `maihan-capital@1.0.0`.
- Browser verification against `next start` (Playwright, system Chrome): **21/21 checks passed** — title `Maihan Capital | Dubai-Based Investment Group`; description/OG/Twitter/application-name all "Maihan Capital"; OG/Twitter image `/images/og-image-capital.jpg`; JSON-LD parses with `name: Maihan Capital`, `subOrganization: [Maihan Gems, Maihan Metals]`, logo `/images/logo-capital.webp`; **zero old-brand strings anywhere in rendered HTML/body**; section order and single `h1` intact; header + footer logo images loaded (1215×516, alt "Maihan Capital"); all 16 images loaded; folio masthead "Maihan Capital · Contact"; footer blurb; Companies block "Maihan Capital" + Gems/Metals divisions + live `maihan-group.com` link; Nasser and Praveen bios in the dialog say Maihan Capital; hero eyebrow/subtext and About lead; 404 status 404 with title `Page not found | Maihan Capital` and updated logo alt; axe-core 4.14.1 **0 violations** on desktop default; no console errors; no failed requests. New share card and logo served 200 with new byte sizes.

### 13.3 Vercel account check — deploy STOPPED (blocked, not attempted)

Evidence gathered before any Vercel write:

| Check | Result |
| --- | --- |
| Vercel CLI | v65.15.0 installed |
| `vercel whoami` | `fk219` |
| Vercel API `/v2/user` using the CLI's stored credential (token not printed) | **email `furqank219@gmail.com`**, username `fk219`, name Furqan Khan, user id `eqQt2m0U3v8TcSKGqNrGTR0S` |
| `vercel teams ls` / API `/v2/teams/{id}` + members | only team `fk219s-projects` ("fk219's projects", team id `team_WaOUc3Nag0xGIDAltqbiJkFe`), sole OWNER `furqank219@gmail.com` |
| Vercel MCP | sees the same single team `fk219s-projects` and its existing projects (e.g. `maihan`, `maihan-gems`, `fkodelabs-portal`); no `maihan-capital` project found |

**Outcome:** the only available Vercel session belongs to **`furqank219@gmail.com`** — the account explicitly marked do-not-deploy. No other account token is stored (no `VERCEL_TOKEN` in the environment, one CLI auth entry, same single team in MCP), so switching accounts is not possible without an interactive login that only Furqan can complete. Per instruction:

- **Deployment STOPPED.** No Vercel project was created or linked, no `vercel deploy`/`--prod` was run, no domain/alias/env var was changed, no other Vercel project was touched.
- **`maihan-capital` project name** is the intended name; `https://maihan-capital.vercel.app` returned HTTP 404 on a read-only probe (no live project; final availability is decided by Vercel on creation — accept the closest available name if taken).
- **Git:** rename changes are committed locally only. **Not pushed to GitHub**, to avoid any chance that a connected Vercel Git integration triggers an unintended deployment under an unverified account. Push after deployment is verified.

### 13.4 Required next step for Furqan (deploy runbook)

1. Log in at https://vercel.com as **`fkodelabs@gmail.com`** and confirm the dashboard account email is fkodelabs@gmail.com (not furqank219@gmail.com).
2. In a terminal on this machine, log the Vercel CLI into that account **yourself** — e.g. `vercel login` and complete the email/browser confirmation. Never share the password or OTP. Confirm the active CLI account email/team before deploying (the CLI username and team list under the right account will differ from `fk219` / `fk219s-projects`).
3. From `E:\FKodeLabs\Clients\maihan-group-parent-final`:

```bash
vercel whoami                  # must correspond to the fkodelabs@gmail.com account/team
vercel --prod                  # project name: maihan-capital (accept closest available if taken)
# once the production URL is known, e.g. https://maihan-capital.vercel.app:
vercel env add NEXT_PUBLIC_SITE_URL production   # value: the exact production URL (https://...)
vercel --prod                  # redeploy so canonical / OG / sitemap / robots use it
```

4. Add the real secret values from §13.5 in the Vercel project settings (production), redeploy if needed, then verify live: `GET /` → 200, title contains "Maihan Capital", sections render, `/images/logo-capital.webp` and `/images/og-image-capital.jpg` resolve. Send a live test enquiry once Resend is configured.
5. Only after that, `git push origin main` (the local commit is otherwise ready).

### 13.5 Environment variables still needed (placeholders only in repo)

| Variable | Status | Needed from Furqan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Not set in Vercel | Set to the production deployment URL after first deploy, then redeploy. |
| `RESEND_API_KEY` | Not set; no real key anywhere | Real Resend API key, server-side secret; contact form stays on its error state + pre-filled `info@maihan-group.com` mailto until supplied. |
| `CONTACT_FROM_EMAIL` | Placeholder in `.env.example` only | Verified sender on a domain authenticated in Resend, e.g. `Maihan Capital <website@your-verified-domain.com>`. |
| `CONTACT_TO_EMAIL` | Optional (defaults to `info@maihan-group.com`) | Confirm if enquiries should go elsewhere. |

**Status of this task:** rename complete and verified; production deployment **blocked ONLY by the Vercel account check** — awaiting Furqan's login as fkodelabs@gmail.com. No production URL exists yet.

*(Resolved in §14 — the account switch was completed via the Chrome `fkodelabs@gmail.com` Google session and the site is live at https://maihan-capital.vercel.app.)*

---

## 14. Production deployment completed — 24 December 2026

### 14.1 Account switch & verification (CLI + web)

- `vercel logout` removed the old `furqank219@gmail.com` CLI token.
- `vercel login` (CLI 65.15.0) started the device flow: `https://vercel.com/oauth/device?user_code=MJVC-WHFP`.
- Opening that URL in the user's Chrome showed an existing **Vercel web session** for `furqank219@gmail.com` (verified via `/api/v2/user` in the tab; it listed team `fk219's projects`). Per the do-not-deploy rule, **Allow Access was not clicked**; the Vercel web session was signed out (no account data changed).
- Vercel login page → **Continue with Google** → Google account chooser listed four accounts → selected **Furqan Khan `fkodelabs@gmail.com`**. Google returned straight to the Vercel device authorization page — **no password, OTP, or extra consent screen was shown**. The device page now showed team **FKodeLabs**.
- Verified via `/api/v2/user` in the tab: `email: fkodelabs@gmail.com`, `username: fkodelabs`, `id: ZZk0EpgU1C9pN48WdZa5fbuj`; team `{ id: team_qayi5diuutOrrd1ulwhQ1B3o, slug: fkodelabs, name: FKodeLabs, plan: pro }`. Clicked **Allow Access** on the CLI device page for that account/team.
- CLI completion: `✓ Logged in as fkodelabs`; `vercel whoami` → `fkodelabs`. CLI token checked read-only against `https://api.vercel.com/v2/user` → **`email: fkodelabs@gmail.com`**, `username: fkodelabs`, `id: ZZk0EpgU1C9pN48WdZa5fbuj`, `defaultTeamId: team_qayi5diuutOrrd1ulwhQ1B3o`. The wrong `fk219` account was never used for any Vercel write.
- **MCP caveat:** the separately authorized Vercel MCP connector still reports the old `fk219's projects` team after the CLI switch (its own token is separate). It was **not** used for any write; every deployment/env call went through the CLI token verified as `fkodelabs@gmail.com`. Reconnect the MCP connector to FKodeLabs before using it for Vercel changes.

### 14.2 Deployments (Vercel CLI, scope `fkodelabs`)

- **Project:** `fkodelabs/maihan-capital` — id `prj_3A72YKaBqC7cvYGdRYPVmgwMOFbi`, name `maihan-capital`, framework Next.js, Node 26.x, created 24 Dec 2026 18:23 IST.
- **Production URL:** **https://maihan-capital.vercel.app** (alias assigned by Vercel; matches the intended name).

| # | Command | Deployment | Ready state | Result |
| --- | --- | --- | --- | --- |
| 1 | `vercel deploy --prod --yes --scope fkodelabs --project maihan-capital --create-if-missing` | `dpl_7zixRkWfHNxAURLJg9NC5gX8kQSr` → https://maihan-capital-14lh80jei-fkodelabs.vercel.app | READY (20 s build) | Created project `fkodelabs/maihan-capital`, deployed Next.js production, aliased https://maihan-capital.vercel.app |
| 2 | `vercel env add NEXT_PUBLIC_SITE_URL --environment production --value "https://maihan-capital.vercel.app" --yes --scope fkodelabs --project maihan-capital` | — | — | Environment variable added: `NEXT_PUBLIC_SITE_URL`, type Config, environment Production |
| 3 | `vercel deploy --prod --yes --scope fkodelabs --project maihan-capital` | `dpl_J1yzoU81JD4UT35jXin2pjJBSsLp` → https://maihan-capital-560m62lsu-fkodelabs.vercel.app | READY (11 s build) | **Current production**; aliased https://maihan-capital.vercel.app; metadata now built with the production URL |

- No plan purchase/upgrade, no other Vercel project or domain touched, no Git connection created (`vercel git connect` not run), no `.vercel` link directory created locally (deploys used `--scope`/`--project` flags).
- Deploy log metadata lists `deploymentProtection: ["vercel_authentication"]`; the public production URL nevertheless returned HTTP 200 to unauthenticated requests during verification, so no sharing setting was changed.

### 14.3 Environment variables (placeholders only; no secrets added)

| Variable | State | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Set** (Production) = `https://maihan-capital.vercel.app` | Verified live: canonical, `og:url`, JSON-LD `url`/`@id`/logo, sitemap `<loc>`, robots `Host`/`Sitemap` all use the production URL. |
| `RESEND_API_KEY` | **Not set — still needed** | No key was invented or stored. Contact form stays on its error state + pre-filled `mailto:info@maihan-group.com` fallback. |
| `CONTACT_FROM_EMAIL` | **Not set — still needed** | Placeholder only (`Maihan Capital <website@your-verified-domain.com>` in `.env.example`); needs a Resend-verified sender. |
| `CONTACT_TO_EMAIL` | Not set (optional) | Defaults to `info@maihan-group.com`; add/confirm if enquiries should go elsewhere. |

### 14.4 Live verification (https://maihan-capital.vercel.app)

- `GET /` → **HTTP 200**, 161,108 bytes, `X-Matched-Path: /`, prerendered from `bom1`; title **`Maihan Capital | Dubai-Based Investment Group`**.
- HTML: canonical `https://maihan-capital.vercel.app`; `og:url` production URL; `og:image` and `twitter:image` `https://maihan-capital.vercel.app/images/og-image-capital.jpg`; JSON-LD `{ name: Maihan Capital, url: production URL, logo: .../images/logo-capital.webp, subOrganization: [Maihan Gems, Maihan Metals] }`; **no old-brand strings**; all 7 sections in DOM.
- `sitemap.xml` → `<loc>https://maihan-capital.vercel.app</loc>`; `robots.txt` → `Host: maihan-capital.vercel.app`, `Sitemap: https://maihan-capital.vercel.app/sitemap.xml`.
- Assets: `/images/logo-capital.webp` 200 (126,372 B), `/images/og-image-capital.jpg` 200 (133,715 B), hero image, icon and apple-icon 200.
- Playwright on live URL (system Chrome): all 7 sections (`top, about, companies, approach, leadership, news, contact`), single `h1` “A house built for the long view.”, 16/16 images loaded, both logos alt “Maihan Capital”, masthead “Maihan Capital · Contact”, Companies “Maihan Gems / Maihan Metals”, contact form hydrated; submitting a valid enquiry with no Resend env produced the `role="alert"` fallback with `mailto:info@maihan-group.com?subject=...`; axe-core 4.14.1 **0 violations**; zero console errors; zero failed requests.
- **Screenshots saved:** `docs/maihan-capital-live.png` (full-page homepage, 1440×11,620 PNG, 10,294,728 bytes, captured with reduced-motion so every scroll-driven section is complete) and `docs/maihan-capital-live-hero.png` (1440×900 live hero viewport).

### 14.5 Remaining items

1. **Resend delivery:** add `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL` in the Vercel project (Production), redeploy if needed, and send a live test enquiry. Until then the form uses the `mailto:` fallback (tested live).
2. **Optional:** confirm `CONTACT_TO_EMAIL`; connect the GitHub repo for auto-deploys (`vercel git connect --scope fkodelabs --project maihan-capital`) if wanted; replace `info@maihan-group.com` / `maihan-group.com` channels when Maihan Capital's own domain/mailboxes are live.
3. **Git:** local commits for the rename, docs and live screenshots are pushed to `origin/main` (`fk219/Maihan-Group-HQ`) after deployment verification. The Vercel project is not Git-connected, so pushes do not trigger deployments.
4. **Content unchanged from §10:** Dr. K profile details, legal-page confirmation and copy sign-off still await client input.

---

## 15. Premium redesign deployed to production — 26 December 2026

- **Date:** 26 December 2026
- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified via `vercel whoami` and the Vercel API before deploying. Team `FKodeLabs` (`team_qayi5diuutOrrd1ulwhQ1B3o`), project `fkodelabs/maihan-capital` (`prj_3A72YKaBqC7cvYGdRYPVmgwMOFbi`).
- **Deployment:** `dpl_Hm5ghtf7Yo9iLmCuHv3KTKSX8xMj`, target production, state READY, deployed with `vercel deploy --prod --yes --scope fkodelabs --project maihan-capital` (manual CLI; project is not Git-connected).
- **Source commit:** `6047f15` — "Premium minimalist-luxury redesign and improvement pass" — pushed to `origin/main` (`fk219/Maihan-Group-HQ`). Remote hash confirmed as `6047f159d16809f0f905e946f067c9e62cef778c`.
- **Pre-deploy checks:** `npm run typecheck` clean; `npm run build` clean (7 static routes). No deploy-blocking errors; no design or copy changes were made for the deploy.
- **Live verification (HTTP 200):** title `Maihan Capital | Dubai-Based Investment Group`; hero `A house built for the long view.`; all 7 sections render in order; 16 of 16 images load; canonical, Open Graph image and sitemap point at the production URL; no old brand names in the HTML; zero console errors or warnings; zero uncaught page errors; zero failed network requests; axe-core 0 violations on the live desktop page, the profile dialog and the mobile page.
- **Live screenshots:** `design-review/live-deployed/` — `desktop-viewport-hero.png`, `mobile-viewport-hero.png`, `desktop-full.jpg` (full page, reduced-motion final state), `live-verify.json`.
- **Design record:** `DESIGN-CHANGELOG.md` (redesign and improvement pass).

### Still needed before launch
1. **Resend:** `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (sender on a Resend-verified domain) in the Vercel project's Production environment. `CONTACT_TO_EMAIL` is optional (defaults to `info@maihan-group.com`). Until then the contact form uses its prefilled `mailto:info@maihan-group.com` fallback. No secrets are stored in this repository.
2. **Custom domain:** point a domain at the project and set `NEXT_PUBLIC_SITE_URL` to it, then redeploy so canonical, Open Graph and sitemap URLs update.
3. **Dr. K profile:** name, title, email, bio and portrait, then remove `pending: true` in `content/team.ts`.
4. **Legal pages:** the Privacy Notice and Terms of Use need counsel review. The footer links to the group's existing `maihan-group.com` policies until then.
5. **Copy approval:** the wording taken from the source (audiences, Approach steps, division descriptions) needs sign-off.

---

## 16. Logo, hero and Dr. K pass deployed — 26 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified with `vercel whoami` and the Vercel API before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_7FJ3KskgEuYDe2YmPjFuimoYYza3`, production, READY, manual CLI deploy (project is not Git-connected).
- **Source commit:** `4919d1a` (pushed to `origin/main`; remote hash confirmed). Previous: `da5f8b3`.
- **Changes:** inline SVG logo from the brand source (header, footer, hero mark, 404); favicon from the new mark (`app/icon.svg`, `app/apple-icon.png`); hero with the mark and a signature row; Dr. Kongkiat Opaswongkarn leadership profile from LDS Investments and Wikitia, with a note that it does not describe a Maihan role. Full detail in `DESIGN-CHANGELOG.md` (v3).
- **Verification:** typecheck and build clean; design suite 36/36; gate 16/16 (Dr. K dialog axe 0 violations desktop and mobile; JSON-LD, favicon, sitemap, robots and assets 200); Lighthouse desktop 100/100/100/100, mobile 98/100/100/100; live console and page errors zero.
- **Live screenshots:** `design-review/live-logo-drk/`. Before-hero: `design-review/live-deployed/`.

### Still open
1. Open Graph share image (`og-image-capital.jpg`) still shows the previous artwork; regenerate from the new logo.
2. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
3. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
4. Dr. K: confirm his public title and whether he belongs in the Leadership grid, given the affiliation note.
5. Legal pages (counsel review) and copy approval.

---

## 17. Logo and hero refinement deployed — 26 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified with `vercel whoami` and the Vercel API before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_13bWUqLyi5BhYQUU5CHo1jN9PdH2`, production, READY, manual CLI deploy (project is not Git-connected).
- **Source commit:** `fa5ac6a`, pushed to `origin/main` (remote hash confirmed). Previous: `4919d1a`.
- **Changes:** heavier silver M-arrow mark; two-line MAIHAN CAPITAL header lockup; oversized hero mark removed and hero shading strengthened; OG share image, favicon and Apple icon regenerated from the new mark. Detail in `DESIGN-CHANGELOG.md` (v4).
- **Verification:** typecheck and build clean; design suite 36/36 (axe 0 across nine states); gate 16/16; Lighthouse desktop 100/100/100/100, mobile 99/100/100/100; live console and page errors zero.
- **Live screenshots:** `design-review/live-logo-hero/`. Before and after comparisons: `design-review/logo-hero-improve/`.

### Still open
1. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
2. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
3. Dr. K: confirm his public title and whether he belongs in the Leadership grid, given the affiliation note.
4. Legal pages (counsel review) and copy approval.

---

## 18. Logo arrow fix and hero refinement deployed — 26 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_F9XM5u7qr7gFQFgL5MdVdVET1eQV`, production, READY, manual CLI deploy.
- **Source commit:** `4ad1d9d`, pushed to `origin/main`. Previous: `8f9b237`.
- **Changes:** mark geometry measured from the brand source at full resolution (mitred left arm, straight right diagonal, source arrowhead wedge, separate right stem); applied to header, footer, favicon, Apple icon, OG image and structured data. Hero: restrained cinematic grade and a brass hairline before the eyebrow. Detail in `DESIGN-CHANGELOG.md` (v5).
- **Verification:** typecheck and build clean; design suite 36/36 (axe 0 across nine states); gate 16/16; Lighthouse desktop 100/100/100/100, mobile 98/100/100/100; live console and page errors zero.
- **Screenshots:** comparison `design-review/logo-arrow-fix/` (source vs new, header close-up); hero and logo before/after `design-review/logo-arrow-hero/` (before, after, live).

### Still open
1. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
2. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
3. Dr. K: confirm his public title and whether he belongs in the Leadership grid, given the affiliation note.
4. Legal pages (counsel review) and copy approval.

---

## 19. Hero image and gradient pass deployed — 26 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_FtmFEZkNCXw9sgYhoCmB3BbLdGaP`, production, READY, manual CLI deploy.
- **Source commit:** `1e79baf`, pushed to `origin/main`. Previous: `80d0540`.
- **Changes:** hero photograph replaced by an original generated abstract (capital-markets curve, brass light, architectural lines, grain). No third-party photograph, no person. Multi-stop navy, obsidian and brass gradients on the hero and section surfaces. The old Dubai photograph is removed from the working tree (still in git history). Logo geometry and copy unchanged. Detail in `DESIGN-CHANGELOG.md` (v6).
- **Verification:** typecheck and build clean; design suite 36/36 (axe 0 across nine states); gate 16/16; Lighthouse desktop 100/100/100/100; mobile 97 then 100 (run-to-run variance); live console and page errors zero.
- **Screenshots:** `design-review/hero-gradient/` (before and after, desktop and mobile); `design-review/live-hero-gradient/` (live).

### Still open
1. The hero image is an original abstract, not a photograph. If you want a photographic finance image, it needs a licensed source with a clear usage licence.
2. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
3. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
4. Dr. K: confirm his public title and whether he belongs in the Leadership grid, given the affiliation note.
5. Legal pages (counsel review) and copy approval.

---

## 20. Hero phrase and luxury UI pass deployed — 26 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`, production, READY, manual CLI deploy.
- **Source commit:** `a2ff520`, pushed to `origin/main`. Previous: `edca5e6`.
- **Changes:** hero headline changed from "A house built / for the long view." to "Capital, composed / for generations." (the old line read as construction). OG image regenerated with the new line. Luxury UI: scrolled header uses a navy-to-obsidian gradient; footer brass hairline; ivory gradient contact button with a warmer hover; section gradients on dark and light surfaces. Logo geometry, routes, contact fallback and Dr. K entry unchanged. Detail in `DESIGN-CHANGELOG.md` (v7).
- **Verification:** typecheck and build clean; design suite 36/36 (axe 0 across nine states); gate 16/16; Lighthouse desktop 100/100/100/100; mobile 98/100/100/100; live console and page errors zero. Live: HTTP 200, new phrase present, old phrase absent, title, logo, OG image and Dr. K entry served.
- **Screenshots:** `design-review/luxury-hero-phrase/` (before and after); `design-review/live-luxury-hero-phrase/` (live).

### Still open
1. The hero artwork is an original abstract, not a photograph. A photographic finance image would need a licensed source.
2. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
3. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
4. Dr. K: confirm his public title and whether he belongs in the Leadership grid, given the affiliation note.
5. Legal pages (counsel review) and copy approval.

---

## 21. Total redesign "Meridian" — built and QA'd, pending Furqan's review (NOT deployed) — 27 December 2026

- **Status:** committed and pushed to `origin/main`; **not deployed**. The live site remains the previous deployment (`dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`).
- **Model:** DeepSeek V4.1 Flash (the session was switched from Claude for this run).
- **Direction:** deep navy `#050b16`–`#0c1c35`, silver `#c9d3e0`, ivory and platinum; a fresh "Meridian" visual system across header, hero, every section, footer and 404.
- **Hero:** full-bleed generated abstract artwork (silver arcs, rising curve, grain), centred eyebrow, silver mark and MAIHAN CAPITAL wordmark, glowing hairline, large serif headline "Disciplined investing / for long-term growth", subline, outlined "Our approach →" button, silver SVG waves, city line and scroll cue. Reduced motion respected.
- **Sections (capitalam-style order, original wording):** Intro/About (header, dark vision band, audiences, principles) → Strategies (six services: Outsourced Investment Office, Curated Fund Access, Private and Public Markets, Wealth Management, Sharia-Compliant Solutions, Capital Introduction) → Approach (Curate, Assess, Select with new finance-abstract line art) → Leadership (incl. Dr. Kongkiat Opaswongkarn, monogram only) → Contact (office details plus glass form panel).
- **Removed:** all gemstone/metals/news/jewellery sections, imagery and copy; old gem-cut drawings; obsolete editorial photos. The only "Jewelry" string left is the Bangkok office building name in the address ("Jewelry Trade Center").
- **Logo:** untouched (same straight-arrow geometry); favicon, Apple icon, structured data and OG unchanged in geometry; the OG share image was regenerated in the new hero style.
- **QA:** typecheck and production build clean; design suite 36/36; gate 16/16; axe 0 violations across all states; zero console/page errors; Lighthouse desktop 100/100/100/100, mobile 97/100/100/100 on the final build. Mobile runs on this host sometimes showed unattributable main-thread stalls when other apps were busy.
- **Screenshots:** `design-review/total-redesign-deepseek/` (desktop and mobile hero, every section, footer, menu, Dr. K dialog, 404, favicon, OG image, hero artwork).
- **Flags for the client:** confirm that Maihan offers the six listed services; confirm whether Dr. K should sit in the Leadership grid; supply a portrait with written permission if one is to be used.

### Still open
1. Furqan's decision on whether to deploy this redesign; live site until then is unchanged.
2. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
3. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
4. Dr. K: confirm his public title and whether he belongs in the Leadership grid; portrait requires written permission.
5. Legal pages (counsel review) and copy approval; services wording confirmation.

### v10 luxury-minimal refinement (27 Dec 2026, pending review, NOT deployed)
- Hero: quieter artwork, smaller lockup, softer hairline glow, restrained headline scale, three waves, centred scroll cue; bottom row removed.
- Site: wider section rhythm, lighter hairlines, service tags removed from Strategies, clean unringed Leadership portraits, lighter Contact arcs and panel border.
- QA: typecheck/build clean; design suite 36/36; gate 16/16; axe 0; console 0; Lighthouse desktop 100/100/100/100, mobile 99/100/100/100.
- Screenshots: `design-review/luxury-minimal/`. Commit follows v9; live site still `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`.

### v11 premium motion layer (27 Dec 2026, pending review, NOT deployed)
- Motion: masked serif line reveal and staggered hero entrance with `--ease-lux`; eyebrow hairlines draw; desktop-only slow hero light drift; header fade-down and logo settle on scroll; scroll-drawn section hairlines; hover micro-interactions (Strategy rows, monogram rings, portrait zoom, button sheen, arrow nudge). Reduced motion fully respected.
- Mobile Lighthouse: hero light drift scoped to desktop after an A/B trace showed it costing main-thread time on mobile.
- QA: typecheck/build clean; design suite 36/36; gate 16/16; axe 0; console 0; Lighthouse desktop 100/100/100/100, mobile 96/100/100/100 clean run.
- Screenshots: `design-review/luxury-minimal/` (incl. `motion-hero-entrance.png`). Live site still `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`.

### v12 hero redesign — editorial split (27 Dec 2026, pending review, NOT deployed)
- Hero: editorial split with copy left (eyebrow, serif headline at up to 5.2rem, subline, outlined CTA + "Speak with us" link) and silver lockup right with glowing hairline and the principles line. Mobile: lockup, principles, then copy, all left aligned.
- QA: typecheck/build clean; design suite 36/36; gate 16/16; axe 0; console 0; Lighthouse desktop 100/100/100/100, mobile 93/100/100/100 clean run.
- Screenshots: `design-review/hero-editorial/`. Live site still `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`.

### v13 homepage polish and hero medallion (27 Dec 2026, pending review, NOT deployed)
- Hero right side rebuilt as an engraved silver medallion (Emblem component: guard circles, rotating tick ring, dotted ring, bright arcs, glow) with wordmark, hairline and principles; hidden on mobile so the lockup is not repeated.
- Homepage: section indices 01–05; vision-band ring ornament; numbered audiences; serif-indexed Strategies entries; larger Approach drawings.
- QA: typecheck/build clean; design suite 36/36; gate 16/16; axe 0; console 0; Lighthouse desktop 100/100/100/100, mobile 94/100/100/100 clean run.
- Screenshots: `design-review/hero-medallion/`. Live site still `dpl_8AyNosUDwf1VwbwArXRDFk8HAi7v`.

---

## 22. Total redesign "Meridian" deployed to production — 29 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`, team FKodeLabs), verified via `vercel whoami` and the Vercel API before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_GMon4FEdQpBahL32fAPRx6RjriDQ`, production, READY, aliased to https://maihan-capital.vercel.app; manual CLI deploy (project not Git-connected).
- **Source commit:** `c92a63d` — "Rebuild hero right side as medallion; polish whole homepage" (includes v9 total redesign through v13 medallion and homepage polish). Pushed to `origin/main`.
- **What shipped since the previous live version:** the full "Meridian" redesign — navy/silver/platinum palette and layered gradients; editorial hero (serif headline left; silver medallion with engraved rings around the mark, wordmark, hairline and principles right; mobile typographic hero); Intro → Strategies (six services) → Approach (Curate, Assess, Select) → Leadership → Contact; all gemstone, metals and news content and imagery removed; numbered section eyebrows; vision-band ornament; premium motion layer with reduced-motion support; regenerated OG image and favicon/Apple icon.
- **Unchanged:** logo geometry (straight arrow), routes, contact form logic and `mailto:info@maihan-group.com` fallback, Dr. Kongkiat Opaswongkarn sourced profile with monogram (no photo, title or quote invented), env vars.
- **Pre-deploy checks:** `npm run typecheck` clean; `npm run build` clean (static routes); design suite 36/36; gate 16/16.
- **Live verification (20/20 checks):** HTTP 200; title `Maihan Capital | Dubai-Based Investment Group`; hero `Disciplined investing for long-term growth`; sections `top,about,strategies,approach,leadership,contact`; all 5 images load; 3 inline logos (header, hero medallion, footer); no gemstone/metals/news wording; old "A house built" phrase absent; contact fallback intact; Dr. K monogram card with public-source note; axe-core 0 violations on live desktop, Dr. K dialog, mobile and open mobile menu; zero console errors, page errors or failed requests.
- **Live screenshots:** `design-review/live-latest/` (desktop and mobile hero, header, full page, sections, footer, menu, Dr. K dialog; `live-verify.json`).
- **Model used:** DeepSeek V4.1 Flash.

### Still open
1. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production. Until then the form falls back to the prefilled `mailto:info@maihan-group.com`.
2. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
3. Dr. K: confirm his public title and whether he belongs in the Leadership grid; the LDS portrait needs written permission before use.
4. Legal pages (counsel review) and copy approval.
5. Confirmation that Maihan offers the six listed services.

---

## 23. Light Contact section deployed — 29 December 2026

- **Production URL:** https://maihan-capital.vercel.app
- **Vercel account:** `fkodelabs@gmail.com` (username `fkodelabs`), verified via the Vercel API and `vercel whoami` before deploy. Project `fkodelabs/maihan-capital`.
- **Deployment:** `dpl_8cWMJy7LVZJBmDNtgBqUzBhYkMk3`, production, READY, aliased to https://maihan-capital.vercel.app; manual CLI deploy.
- **Source commit:** `831f632` — "Move Contact section and form to light ivory surface".
- **Change:** Contact section and form now sit on the light platinum surface with ink text, light-tuned hairlines/arcs, a white paper form panel, ink underline fields, dark-red validation errors and a deep navy submit button. All other sections, copy, logo geometry, Dr. K profile, routes and env are untouched.
- **Full-page alternation (verified live from computed styles):** hero dark → About light → Strategies dark → Approach light → Leadership dark → Contact light → Footer dark.
- **QA:** typecheck and production build clean; design suite 36/36; gate 16/16; axe 0 in every state; zero console/page errors; Lighthouse desktop 100/100/100/100 (TBT 0 ms), mobile 99/100/100/100 (LCP 0.9 s, TBT 120 ms, CLS 0).
- **Live verification (14/14):** HTTP 200; title; hero headline; contact light; footer dark; full alternation; no gemstone/real-estate wording; axe 0 on desktop, contact validation, delivery error and mobile; zero console/page errors or failed requests.
- **Screenshots:** local `design-review/contact-white/`; live `design-review/live-contact-white/`.

### Still open
1. Resend: `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Production (form falls back to `mailto:info@maihan-group.com`).
2. Custom domain, then `NEXT_PUBLIC_SITE_URL` and a redeploy.
3. Dr. K: confirm public title and whether he belongs in the Leadership grid; portrait needs written permission.
4. Legal pages (counsel review) and copy approval.
5. Confirmation that Maihan offers the six listed services.
