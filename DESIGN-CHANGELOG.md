# Design change log: Maihan Capital minimalist-luxury pass

Status: built and verified locally (production build on http://localhost:3000). Not deployed. Awaiting Furqan's approval.

Scope: design only. Copy, routes, division structure (Maihan Gems and Maihan Metals), the contact fallback (prefilled mailto:info@maihan-group.com until Resend is configured) and env vars are unchanged.

Review evidence: `design-review/before`, `design-review/after`, `design-review/compare` (before/after side by side, desktop and mobile).

## Direction applied
- **Palette:** obsidian (#0b0e12) and ivory (#f5f2ea) base. Brass (#c9a96b on dark, #7a5f2c on light) is used only for eyebrows, the active-nav underline and focus rings.
- **Type:** one scale in CSS: `t-display`, `t-h2`, `t-h3`, `t-lead`, `t-body`, `t-small`, plus the tracked uppercase `eyebrow`. Headline accents are italic in the same colour, not gold.
- **Surfaces:** hairline rules (`rule-dark`, `rule-light`) replace boxes and cards.
- **Removed:** grain textures, radial gradient blobs, the hero vertical-line overlay, brass gradient frames, matte boards with apertures, the paper folio sheet and its fold, card shadows, lift-on-hover, index badges, decorative gem wireframes and the GemMark ornament.
- **Imagery:** full-bleed on mobile for every division; full-bleed across the viewport for the hero and the About photograph. Quiet captions.
- **Motion:** fade with a 14px translate on scroll; hero entrance is a 1.4s fade with a 16px rise; hero parallax reduced to ±2.5%. No bounce. Reduced motion shows every section in its final state (verified).

## Section by section
| Section | Before | After |
|---|---|---|
| Header | Gold underline, heavy navy bar | Obsidian with a hairline; tracked uppercase links; brass only on the active underline |
| Hero | Radial glows, vertical lines, gold italic accent | Full-bleed photo, functional shade only, headline low-left, hairline scroll cue |
| About | Overlapping framed images, drop cap, icon ornament, numbered principles | Full-bleed photo with caption, one inset detail image, vision as a serif statement, hairline audience list, principles without numbers |
| Companies | Matte paper boards with apertures and shadows; brass divider | Obsidian; company name as a headline; full-bleed division photos alternating sides; materials as a hairline ledger |
| Approach | Velvet panels with engraved frames | Ivory; engraved gold drawings directly on the paper, separated by hairlines |
| Leadership | Brass gradient frames, wireframe gem, bordered dialog | Flat portraits, hairline under each card, plain monogram for the pending profile, obsidian dialog with one hairline |
| News | Bordered cards, index tabs, lift on hover | Full-width images; category and date on a hairline; serif titles; quiet text links |
| Contact | Paper folio sheet with fold, bordered office cards | Obsidian; channels and offices with hairlines; underline fields; ivory primary button; prefilled mailto fallback unchanged |
| Footer | Gold headings, bordered top | Obsidian-deep; same content and links, quieter hierarchy |
| 404 | Velvet panel, gem ornament | Obsidian; headline and single text link |

## Verification (production build, local)
- `npm run typecheck`: clean. `npm run build`: clean, all 7 static routes.
- Automated design QA: **36/36 checks passed**. Covers copy and route invariants, section order, nav labels, divisions kept, 16 of 16 images loaded with alt text, no placeholder text, mailto fallback, dialog focus behaviour, contact validation and fallback, reduced motion, overflow at 8 widths, 404, and zero console warnings or errors and zero failed requests.
- **axe-core 4.14.1 (WCAG 2.2 AA tags): 0 violations** in all 9 states (desktop default, profile dialog, contact validation, contact delivery error, mobile default, mobile menu, mobile dialog, 404).
- **Lighthouse (production, single run):** desktop 100 / 100 / 100 / 100. Mobile 98 / 100 / 100 / 100 (targets: desktop 95+, mobile 90+). Mobile FCP 0.9 s, LCP 0.9 s, TBT 160 ms, CLS 0.

## Fixes made during verification
- Footer office labels were `slate/70` (about 3.9:1 on the footer background). Changed to full slate.
- Audience and principle rows used a 1px rule class as a container, which left grey blocks. Changed to border-top.
- Mobile menu arrows changed from brass to slate to keep brass as a light accent.

## Decisions for Furqan to approve
1. **Matte boards retired.** The museum-matte division spreads from the donor direction are replaced by full-bleed photography, per this brief's "imagery full-bleed". Reversible.
2. **Paper folio retired.** The contact form now sits on obsidian. The folio was a skeuomorphic sheet, which the brief asks to remove.
3. **Section rhythm:** ivory and obsidian alternate (About ivory, Companies obsidian, Approach ivory, Leadership obsidian, News ivory, Contact obsidian, footer deep).
4. **Gem ornaments removed** from the About, Approach, Leadership, Contact and 404 sections. The step-cut engraved drawings in Approach are kept, as they carry the Approach content.

## Not changed (noted)
- Dev-only Next.js image hints about the largest contentful paint do not appear in the production build.
- The three base Approach stock photos are still unused and remain in `public/`.
- Changes are uncommitted in the working tree. No deployment has been made.

---

## Improvement pass (v2): refinement, not restructure

Status: built, verified locally on a production build. Not committed, not pushed, not deployed. Awaiting Furqan's approval.

Screenshots: `design-review/improvement/` (desktop and mobile, all sections, dialog, menu).

### Changes
- **Typography (global):** headlines use `text-wrap: balance`, body and lead copy use `text-wrap: pretty`. Tighter leading and tracking on display and h2 (display 0.98 / -0.03em; h2 1.04 / -0.022em). h3 leading tightened to 1.18.
- **Spacing and rhythm:** section padding reduced to `clamp(5rem, 9vw, 10rem)`, so mobile sections breathe without long dead gaps. Companies, Leadership and News use tighter mobile gaps and keep the desktop spacing.
- **Brass restraint:** brass now marks only the hero eyebrow, the section eyebrows and the link hover states. Division labels, office labels, the news category, the Approach step numbers, the About vision and "who we serve" labels, and the dialog eyebrow moved to slate, ink-soft or ivory. The footer link is ivory with a brass hover.
- **Motion:** the scroll reveal uses an ease-out curve over a slightly shorter range (entry 0% to cover 22%). Reduced motion still shows every section in its final state.
- **Hero:** no structural change. The hero's refinement comes from the global type and motion settings above.

### Fixes made during this pass
- A scripted bulk edit corrupted three component files (`Approach.tsx`, `Contact.tsx` and `Footer.tsx`), mangling tags and letters. Each was rewritten from its clean source, with the copy and links unchanged. A repository-wide scan then found no remaining corruption, and typecheck passes.
- Footer office labels remained at reduced opacity; now full slate (previous pass).

### Verification (production build)
- `npm run typecheck`: clean. `npm run build`: clean, all 7 routes.
- Design suite: **36/36 passed**, including copy, route and divisions invariants, 16 of 16 images loaded, mailto fallback, dialog focus, contact validation and fallback, reduced motion, overflow at 8 widths, 404, and zero console warnings or errors.
- axe-core (WCAG 2.2 AA): **0 violations** in all 9 states.
- Lighthouse (single run each): **desktop 100 / 100 / 100 / 100**; **mobile 97 / 100 / 100 / 100** (targets 95+ and 90+). Mobile FCP 0.9 s, LCP 0.9 s, TBT 200 ms, CLS 0.

### Still open
- Furqan's approval before commit, push or deploy.
- The three base Approach photos remain unused in `public/`.
