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

---

## Logo, hero and Dr. K pass (v3)

Status: built and verified on a production build, committed, and deployed to production after the gates passed.

Screenshots: `design-review/logo-drk/` (hero, header logo, Dr. K card and dialog, footer; desktop and mobile). Before-hero captures: `design-review/live-deployed/` (the previous live state).

### Logo
- Rebuilt from the brand source (`design-review/maihan-logo-source.jpg`) as an inline SVG component, `components/Logo.tsx`, using the source's own coordinates. Silver metallic mark and wordmark on dark surfaces, solid obsidian on light. The background is transparent.
- Layouts: horizontal (header, 404), stacked (footer), mark only (hero).
- The wordmark is set in the site serif, which only works inline. A standalone SVG at `public/images/logo-capital.svg` is used for structured data.
- Favicon: `app/icon.svg` (mark on obsidian). The old `app/icon.png` was removed. `app/apple-icon.png` was rendered from the new SVG.
- Not done: the Open Graph share image (`public/images/og-image-capital.jpg`) still carries the previous artwork. It needs regenerating from the new logo.

### Hero
- Same headline, subtext and eyebrow copy. Headline set in the new type scale.
- The silver mark sits beside the headline on large screens, and is hidden on smaller screens.
- A hairline signature row at the foot shows "Dubai · Bangkok" and the scroll cue.
- Motion unchanged: CSS entrance, parallax and copy drift, all disabled under reduced motion.

### Dr. Kongkiat Opaswongkarn (Leadership)
- Biography limited to facts from the two public sources listed on the card: LDS Investments and Wikitia. Roles are stated as those sources state them.
- The card and dialog show the note "Biography from public sources. It does not describe a role at Maihan Capital." This avoids implying a Maihan role inside the leadership grid.
- No photograph and no quote. Monogram "KO". No email address published.
- Dialog lists both sources as discreet external links.

### Verification
- `npm run typecheck`: clean. `npm run build`: clean.
- No lint script exists in this project, so lint was not run.
- Design suite: 36/36. The image-count floor moved from 16 to 14 because the two logos are now SVG, not `<img>`. Every remaining image loads.
- Gate checks: 16/16. Dr. K dialog axe 0 violations (desktop and mobile). JSON-LD logo and favicon resolve. Sitemap, robots, the logo, the icon and the OG image return 200.
- Lighthouse (production): desktop 100 / 100 / 100 / 100; mobile 98 / 100 / 100 / 100.

### Copy
- Copy outside the Dr. K entry and the sourced Sources label is unchanged.
- Reference structure from capitalam.com was used for tone and layout only. No copy, facts or claims were taken from it.

### Still open
- Regenerate the Open Graph share image from the new logo.
- Resend (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`), custom domain, legal copy review, and copy approval.
- Confirm Dr. K's public title and whether he should appear in the Leadership grid at all, given the affiliation note.

---

## Logo and hero refinement (v4)

Status: built, verified on a production build, committed, and deployed after the gates passed.

Evidence: `design-review/logo-hero-improve/` (before and after hero and header, footer, OG image; the `after/` folder holds the full set).

### Logo
- Mark redrawn with a heavier stroke (17 units, up from 13) and a larger arrowhead, on the source's own geometry.
- Header lockup is now two lines: MAIHAN over CAPITAL, set beside the mark, so the wordmark is legible at header size. The previous single-line wordmark was too small.
- Stacked lockup (footer) keeps the single-line wordmark.
- OG share image regenerated from the new lockup and the hero photograph (`public/images/og-image-capital.jpg`, 1200×630).
- Favicon (`app/icon.svg`) and Apple icon (`app/apple-icon.png`) regenerated from the same mark.

### Hero
- The oversized bottom-right mark is removed. It competed with the headline and overlapped the highway and skyline.
- Shading is heavier at the base and along the left, so the headline sits on a darker ground.
- Hierarchy unchanged: brass eyebrow, large serif headline with an italic second line, a short subline, then a hairline signature row (cities and scroll cue).
- Copy unchanged. Motion unchanged and respects reduced motion.

### Verification
- Typecheck and production build clean.
- Design suite 36/36, including axe 0 violations in all nine states.
- Gate 16/16: Dr. K dialog axe 0 violations (desktop and mobile), JSON-LD, favicon, sitemap, robots and assets return 200.
- Lighthouse (production): desktop 100 / 100 / 100 / 100; mobile 99 / 100 / 100 / 100.
- Zero console or page errors on the after-captures.

---

## Logo arrow fix and hero refinement (v5)

Status: built, verified on a production build, committed, and deployed after the gates passed.

Evidence: `design-review/logo-arrow-fix/source-vs-new.png` (source crop and new mark at the same scale, dark background), `design-review/logo-arrow-fix/header-closeup.png`, and `design-review/logo-arrow-hero/` (before and after, desktop and mobile, header, footer, favicon).

### Logo geometry
- Measured from the brand source at full resolution (source pixels, not visual estimates): stem x 363–380, peak at about (363, 882), V tip at about (457, 999), arrowhead apex (571, 865), arrowhead base (521, 889)–(559, 916), right stem top cut at about (529–546, 917–934), stems end at y 1032, wordmark baseline 1104.
- The left stem and the diagonal to the V are one mitred path. The right diagonal is one straight segment from the V through the arrowhead base midpoint, with no bend.
- The arrowhead is the source's wedge, with its base across the shaft. The previous triangle sat on the wrong side, which made the arrow look crooked.
- Applied to: header lockup, footer, hero mark (removed from the hero, see below), favicon (`app/icon.svg`), Apple icon, OG image, and structured data (`public/images/logo-capital.svg`).

### Hero
- Cinematic grade on the photograph: a little less saturation, a deeper navy cast at the top, and a stronger base shade.
- Brass hairline leads into the eyebrow. Copy, headline hierarchy and scroll cue are unchanged.
- The oversized mark stays removed; the header carries the logo.

### Verification
- Typecheck and production build clean.
- Design suite 36/36, with axe 0 violations across nine states.
- Gate 16/16. The Dr. K dialog has axe 0 violations on desktop and mobile.
- Lighthouse (production): desktop 100 / 100 / 100 / 100; mobile 98 / 100 / 100 / 100.
- Zero console or page errors on the after-captures.

---

## Hero image and gradient pass (v6)

Status: built, verified on a production build, committed, and deployed after the gates passed.

Evidence: `design-review/hero-gradient/` (before and after, desktop and mobile; the source render is `hero-abstract-source.png`).

### Hero image
- Replaced the Dubai night photograph, which read as a property brochure, with an original abstract image: `public/images/editorial/hero-capital-abstract.jpg`. It is generated in code, so there is no third-party photograph and no licence to track. It has a rising capital-markets curve, a brass light bloom, fine architectural lines and film grain.
- The old photograph is removed from the repository working tree. It remains in git history.
- The OG share image uses the same artwork.
- No photograph of any person is used. Dr. K keeps the monogram.

### Gradients
- Hero: multi-stop shading with a navy cast at the top, a brass glow in the upper right, a deep obsidian base under the copy, and a quiet grain layer.
- Section surfaces are named gradients instead of flat colour: `surface-dark` (obsidian to navy to brass-tinted obsidian) for Companies, Leadership, Contact and the hero; `surface-light` (ivory with a warm brass cast) for About, Approach and News; `surface-deep` for the footer.

### Unchanged
- Logo geometry (straight arrow), copy, headline, routes, contact fallback and Dr. K entry.

### Verification
- Typecheck and production build clean.
- Design suite 36/36, with axe 0 violations across nine states.
- Gate 16/16, using the new hero image in place of the removed photograph.
- Lighthouse (production): desktop 100 / 100 / 100 / 100. Mobile 97 on the first run and 100 on a second run; the first result was run-to-run variance.
- Zero console or page errors.

---

## Hero phrase and luxury UI pass (v7)

Status: built, verified on a production build, committed, and deployed after the gates passed.

Evidence: `design-review/luxury-hero-phrase/` (before and after, desktop and mobile, header, footer, Dr. K card and dialog).

### Hero phrase
- Replaced "A house built / for the long view." with **"Capital, composed / for generations."**
- Why: "A house built" reads as construction and property. The new line describes how capital is held, which fits an investment group. It also echoes the existing About copy ("hold what we build for generations"), so it adds no new claim.
- The phrase is set in the site serif, with the second line in italic.
- The OG image uses the same headline.

### Luxury UI
- **Header:** once scrolled, the bar uses a navy-to-obsidian gradient with a light blur, in place of a flat fill and a plain border.
- **Footer:** a brass hairline fades in from both ends across the top edge, on a deep obsidian gradient.
- **Primary button (contact):** an ivory gradient with a warmer hover, and a brass focus outline.
- **Section surfaces:** dark sections (Companies, Leadership, Contact) use an obsidian-to-navy gradient with a faint brass cast. Light sections (About, Approach, News) use an ivory gradient with a warm brass tint.
- **Hero:** multi-stop shading, a brass glow, and a quiet grain layer over the abstract artwork.
- Motion, reduced-motion handling, and the Dr. K monogram entry are unchanged.

### Unchanged
- Logo geometry (straight arrow), routes, contact fallback, Dr. K entry, and the rest of the copy.

### Verification
- Typecheck and production build clean.
- Design suite 36/36, with axe 0 violations across nine states.
- Gate 16/16.
- Lighthouse (production): desktop 100 / 100 / 100 / 100; mobile 98 / 100 / 100 / 100.
- Zero console or page errors.

---

## Client feedback pass: investment-firm direction (v8)

Status: built, verified on a production build, committed, and deployed after the gates passed.

Evidence: `design-review/client-feedback-capitalam/` (desktop and mobile hero, header, footer, Dr. K card and dialog, and full-page and per-section captures).

### Hero (client sample)
- Centred composition on a deep navy gradient: the silver mark and MAIHAN CAPITAL wordmark (the existing logo component, geometry untouched), a hairline with a centre glow, the tagline "Disciplined investing for long-term growth", and an outlined "Our approach →" button.
- A silver wave sweeps the foot of the hero, drifting very slowly. Motion stops under reduced motion.
- The hero photograph is removed; the sample has none.

### Navigation
- About, Strategies, Team, Contact, and an outlined "Investor access" button (desktop). Investor access links to the contact section, since no investor portal exists yet.

### Structure (mirrors the reference's section order, with original wording)
- Intro (About), Strategies (services), Approach, Leadership, Contact.
- Services: Outsourced Investment Office, Curated Fund Access, Private and Public Markets, Wealth Management, Sharia-Compliant Solutions, Capital Introduction. Service descriptions are original wording; each is a description of an offering, with no track-record, AUM, licence or regulatory claim.
- Approach steps renamed Curate, Assess and Select.

### Removed
- All gemstone and metals content: the Gems and Metals sections, their photographs, the News section (which carried gemstone and metals articles), the office photographs, the jewellery photographs, and unused approach stock photos. Team bios no longer mention gemstones or precious metals.
- The Bangkok office address still reads "Jewelry Trade Center", which is the building's name in the address, not imagery. Flagged for the client to confirm.

### Palette
- Navy, silver and ivory replace the obsidian and brass accents. Brass is no longer used.

### Dr. Kongkiat Opaswongkarn
- No photograph. The monogram remains.
- Finding: the LDS Investments page does contain a portrait (`dr_edited…png`, hosted on that site). Its reuse rights are unconfirmed, and using it would imply an endorsement. Written permission is needed before it can be used.

### Verification
- Typecheck and production build clean.
- Design suite 36/36 (axe 0 across nine states); gate 16/16.
- Lighthouse (production): desktop 100 / 100 / 100 / 100; mobile 97 / 100 / 100 / 100.
- Zero console or page errors.

### Logo
- Unchanged. Straight arrow and geometry as in v5.

---

## Total redesign "Meridian" (v9)

Status: built, QA'd and committed. **Not deployed** — awaiting Furqan's review. Live site unchanged.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/total-redesign-deepseek/` (desktop and mobile: hero, header, every section, footer, mobile menu, Dr. K dialog, 404, favicon, OG image, hero artwork).

### Visual system
- **Palette:** deep navy (#050b16 to #0c1c35), silver (#c9d3e0), ivory (#f3f1ea) and platinum (#f3f2ee). Every section uses a multi-stop gradient surface (`surface-night`, `surface-platinum`, `surface-band`, `surface-abyss`, `panel-glass`) — no flat colour blocks.
- **Typography:** Cormorant Garamond display and italic accents; Outfit for tracked uppercase labels and body. One type scale: `t-hero`, `t-display`, `t-h2`, `t-h3`, `t-statement`, `t-lead`, `t-body`, `t-small`, `eyebrow`.
- **Header:** transparent over the hero; a navy gradient bar with a hairline fades in on scroll. Centred logo lockup left, centred nav (About, Strategies, Team, Contact), outlined Investor access button, restyled full-screen mobile menu.
- **Hero:** full-bleed generated navy/silver abstract (rising arcs, grain, light bloom), centred eyebrow, stacked silver mark and MAIHAN CAPITAL wordmark, glowing hairline, serif headline "Disciplined investing / for long-term growth" (italic second line), subline, outlined "Our approach →" button, silver wave SVG with slow drift, city line and scroll cue. Reduced motion stops all motion.
- **About:** platinum opening, a full-bleed navy vision statement band between hairlines, audiences and principles set as hairlines.
- **Strategies:** six services in a two-column ledger with index, tag, serif title and description. No imagery.
- **Approach:** three steps (Curate, Assess, Select) with new finance-abstract line drawings (converge, matrix, ascent). Old gem-cut drawings removed (`lib/gem-geometry.ts` deleted).
- **Leadership:** portraits with hairline rings and quiet hover; Dr. Kongkiat Opaswongkarn keeps the KO monogram, public-source note and source links; no portrait.
- **Contact:** deep navy with decorative silver arcs, hairline office entries, glass form panel, underline fields, silver submit button.
- **Footer and 404:** deep abyss gradients, glowing top hairline, refined type.

### Content
- New hero copy (original): "Disciplined investing for long-term growth"; subline "An investment group serving private clients, family offices, institutions and corporates — from Dubai and Bangkok."
- Service tags added (Governance & policy, Manager selection, Multi-asset, Private clients & families, Values-aligned, Network & access).
- All gemstone, metals and News copy and imagery removed. The only remaining "Jewelry" string is the Bangkok office building name in its address.
- Logo geometry, routes, contact fallback, env vars and the Dr. K profile are unchanged.

### QA
- `npm run typecheck`: clean. `npm run build`: clean.
- Design suite: 36/36. Gate checks: 16/16. axe-core: 0 violations across all tested states (desktop, dialog, form validation, delivery error, mobile, menu, 404). Zero console errors, page errors or failed requests. No overflow 320–1920px.
- Lighthouse (final build): desktop 100 / 100 / 100 / 100; mobile 97 / 100 / 100 / 100 (LCP 0.9 s, TBT 190 ms, CLS 0). Some repeated mobile runs on this host showed host-level main-thread stalls (unattributable long tasks) while other apps were busy.

### Flags for the client
- Confirm that Maihan offers all six listed services (wording drafted from the brief).
- Confirm whether Dr. K should remain in the Leadership grid; a portrait needs written permission.

---

## Luxury-minimal refinement (v10)

Status: built, QA'd, committed and pushed. **Not deployed** — live site unchanged; awaiting Furqan's review.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/luxury-minimal/` (desktop and mobile hero, header, every section, footer, menu, Dr. K dialog, 404, favicon, OG image, hero artwork).

### Hero
- Quieter artwork: deeper navy field, fewer and finer silver meridians, softer light, smaller grain.
- Calmer stack: eyebrow with short hairlines, slightly smaller silver mark and wordmark, softer glowing hairline, serif headline at a more restrained scale (`t-hero` max 4.7rem), two-line subline, outlined "Our approach →" button.
- Bottom row removed. A single centred scroll cue (label plus drawing hairline) sits under the waves.
- Waves reduced from four curves to three, lower and lighter.

### Site-wide refinements
- Section rhythm widened (`section-y` up to 11rem). Headings slightly smaller and set with more air; hairline alphas lightened.
- Strategies: service tags removed; each entry now carries only its index, serif title and description.
- Leadership: card rings and bottom image overlays removed for clean portraits; monogram plate unchanged in spirit.
- Contact: decorative arcs lightened; form panel border softened.
- Outlined buttons and links: lighter borders, softer hover glow.
- Copy, logo geometry, routes and Dr. K profile unchanged.

### Verification
- Typecheck and production build clean.
- Design suite 36/36; gate 16/16; axe 0 violations in all states; zero console or page errors.
- Lighthouse (final build): desktop 100 / 100 / 100 / 100 (TBT 0 ms); mobile 99 / 100 / 100 / 100 (LCP 0.9 s, TBT 120 ms, CLS 0).

---

## Premium motion layer (v11)

Status: built, QA'd, committed and pushed. **Not deployed** — live site unchanged; awaiting Furqan's review.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/luxury-minimal/` (refreshed screenshots plus `motion-hero-entrance.png`, a mid-entrance frame).

### What moves now
- **Hero entrance:** staggered rise of eyebrow, lockup, hairline, subline and button; the two serif headline lines rise through soft masks (`hero-line` / `hero-line-inner`); the eyebrow hairlines draw outward; the scroll cue follows last. Easing switched to a luxury expo curve (`--ease-lux`).
- **Hero atmosphere:** extremely slow light drift (`hero-breathe`, 30 s alternate) on the hero artwork — scoped to desktop (≥1024 px) because the mobile Lighthouse trace showed it costing main-thread time; a faint scroll parallax and the drifting silver waves remain.
- **Header:** fades down on load; when scrolled into its solid state, the logo eases to 93% and the gradient bar fades in.
- **Sections:** leading hairlines draw in via scroll-driven `scaleX` (`draw-rule`); reveals use the luxury curve; Strategy rows drift 6 px on hover; Leadership portraits ease to 1.045× and the monogram rings rotate gently; the primary and outlined buttons carry a slow light sheen on hover; arrow links nudge.
- **Reduced motion:** every animation is suppressed (duration 0.01 ms, delays 0, final states shown) — verified.

### Verification
- Typecheck and production build clean.
- Design suite 36/36; gate 16/16; axe 0 violations in all states; zero console or page errors.
- Lighthouse (final build): desktop 100 / 100 / 100 / 100 (TBT 0 ms); mobile 96 / 100 / 100 / 100 on a clean run (LCP 0.9 s, TBT 240 ms, CLS 0). Repeated runs on this busy host intermittently show an exact 10,000 ms synthetic main-thread pause in the trace; those runs were discarded.

---

## Hero redesign: editorial split (v12)

Status: built, QA'd, committed and pushed. **Not deployed** — live site unchanged; awaiting Furqan's review.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/hero-editorial/` (desktop, mobile and 320 px hero; full set of sections, header, footer, menu, Dr. K dialog, 404, favicon).

### New hero layout
- Replaced the centred stack with an editorial split: copy on the left (eyebrow with short rule, large serif headline "Disciplined investing / for long-term growth" at up to 5.2rem, subline, outlined "Our approach →" button plus a quiet "Speak with us →" link), and the silver mark and wordmark on the right above a glowing hairline and the principles line "Stewardship · Discipline · Discretion".
- Mobile order: lockup, principles, eyebrow, headline, subline and actions — all left aligned. Headline lines stay single-line at 320, 390 and 1440 px.
- Legend text: "Stewardship · Discipline · Discretion" is drawn from the existing About principles; "Speak with us" links to the contact section.
- Veil retuned so the left sits darker for the serif copy while a soft silver glow holds the lockup on the right; the artwork, three waves, bottom city line and scroll cue remain. Masked line reveals, draw-in rules, sheen and hover micro-interactions unchanged; reduced motion respected.

### Verification
- Typecheck and production build clean.
- Design suite 36/36; gate 16/16; axe 0 violations in all states; zero console or page errors; no horizontal overflow 320–1920 px.
- Lighthouse (final build): desktop 100 / 100 / 100 / 100 (LCP 0.3 s); mobile 93 / 100 / 100 / 100 on a clean run (LCP 0.9 s, TBT 320 ms, CLS 0). Further mobile runs on this busy host again showed the synthetic host pause and were discarded.

---

## Homepage polish and hero medallion (v13)

Status: built, QA'd, committed and pushed. **Not deployed** — live site unchanged; awaiting Furqan's review.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/hero-medallion/` (desktop, mobile and 320 px hero; every section, header, footer, menu, Dr. K dialog, 404, favicon).

### Hero right side, rebuilt
- The floating right-hand lockup is replaced by an engraved silver medallion (`components/Emblem.tsx`): guard circles, a 72-tick ring that rotates very slowly, a dotted inner ring and two bright arcs around the M mark (same Logo geometry), with a soft radial glow behind.
- Beneath the medallion: the MAIHAN CAPITAL wordmark in tracked serif, the glowing hairline and the principles line.
- On mobile the medallion is hidden: the header carries the lockup, so the hero is pure typography (eyebrow, headline, subline, actions, waves) and no longer repeats the logo. Hero fits 900 desktop / 844 mobile; 320 px scrolls gently at 685 px.

### Whole-homepage polish
- Section eyebrows now carry editorial index numerals 01–05 (About, Strategies, Approach, Leadership, Contact).
- About: the vision band gains a fine concentric-ring ornament on its right (echoing the medallion); audiences are numbered 01–04.
- Strategies: each entry now uses a larger serif-italic index numeral on the left, title and description beside it.
- Approach: drawings enlarged slightly; wider left column.
- Motion unchanged (masked line reveal, draw-in rules, emblem tick rotation/glow/mark float on desktop, sheen and hover micro-interactions), with reduced motion respected.

### Verification
- Typecheck and production build clean.
- Design suite 36/36; gate 16/16; axe 0 violations in all states; zero console or page errors; no overflow 320–1920 px.
- Lighthouse (final build): desktop 100 / 100 / 100 / 100 (LCP 0.3 s, TBT 10 ms); mobile 94 / 100 / 100 / 100 clean run (LCP 0.9 s, TBT 290 ms, CLS 0).
- An axe issue caught during the pass (an index span wrapped inside a `dl` group) was fixed by moving the index into the `dt` (aria-hidden).

---

## Light Contact section for alternating rhythm (v14)

Status: built, QA'd, committed and pushed. Awaiting deploy.

Model: DeepSeek V4.1 Flash.

Evidence: `design-review/contact-white/` (desktop and mobile contact, full pages, validation and delivery-fallback states).

### What changed (Contact only)
- The Contact section now uses the light platinum surface (`surface-platinum`) with ink text, matching About and Approach. All contact copy, layout and the form logic are unchanged.
- Direct links, offices and labels switch to ink / ink-soft / silver-ink; the decorative arcs are now faint ink lines.
- The form sits in a white "paper" panel (`panel-paper`), with ink labels and placeholders, ink underline fields (autofill, focus and caret tuned for light), dark-red validation errors, and a deep navy gradient submit button (`btn-navy`) with a light sheen.
- Loading skeleton and the no-JavaScript note use ink tones.

### Full-page sequence (verified from computed styles)
Hero (navy gradient) → About (light) → Strategies (navy) → Approach (light) → Leadership (navy) → Contact (light) → Footer (navy).

### Verification
- Typecheck and production build clean.
- Design suite 36/36; gate 16/16; axe 0 violations in all states (incl. contact validation, delivery error and mobile); zero console/page errors.
- Lighthouse: desktop 100 / 100 / 100 / 100 (TBT 0 ms); mobile 99 / 100 / 100 / 100 (LCP 0.9 s, TBT 120 ms, CLS 0).
