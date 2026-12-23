# QA report — Maihan (Parent Group)

Date: 22 December 2026  
Project: `Clients/Maihan-Parent-Group` (`prj_mah_parent`)  
Stack: Next.js 16.5.3, React 19.2.1, TypeScript, Tailwind CSS 4, Framer Motion, React Hook Form, Zod, Resend

## Build and type safety

- `npm run typecheck` — passed.
- `npm run build` — passed in a clean copy and again in the project folder; all routes prerender and the contact Server Action is available at runtime.
- `npm audit --omit=dev` — 0 production vulnerabilities at the time of the dependency install.

## Lighthouse 13.9.1

Local production build, final source:

| Run | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile (throttled, run 1) | 92 | 100 | 100 | 100 |
| Mobile (throttled, run 2) | 99 | 100 | 100 | 100 |
| Mobile (throttled, run 3) | 99 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

On the best mobile run FCP/LCP were 0.9 s, TBT 110 ms, Speed Index 0.9 s and CLS 0; the slower first mobile run had TBT 350 ms. Desktop metrics were FCP/LCP/Speed Index 0.3 s, TBT 0 ms and CLS 0. The scores vary between runs on the shared machine; all final runs remain above the 90 target.

## Accessibility

- **axe-core 4.14.1** — 0 violations in six tested states: desktop default, mobile default, mobile menu open, leadership dialog open, contact form in validation state, and contact delivery-error state with the pre-filled email fallback. Pass counts were 44, 44, 34, 21, 48 and 48.
- Remaining axe “incomplete” checks were reviewed manually: they are text over gradient/photo backgrounds, single-character arrows with `aria-hidden`, the skip link while `main` is intentionally inert behind the open menu, and the dialog’s decorative × close glyph.
- **Hero contrast** — pixel measurement against actual glyph pixels and the rendered background at 320, 390, 768, 1024, 1280, 1440 and 1920 px widths measured a worst-case contrast of **6.62:1** (gold-light italic over the tablet hero photo). Main body text, subtext, eyebrows, scroll cue, form placeholders and form underlines were checked against their tokens; all meet AA. The photo overlays were strengthened after the first measurement exposed failures over bright city lights.
- Focus moves to the destination section after mobile navigation; Escape closes the menu and restores focus to the toggle; `main` and `footer` are inert while the menu is open. The native leadership dialog traps focus, closes on Escape or backdrop click and returns focus to the originating card.
- Interactive links and buttons on the page were checked for touch-target size during the axe runs. Heading order and landmarks pass.

## Functional Playwright checks (24 groups on the premium build, all passed)

- Metadata, canonical URL, custom 1200×630 Open Graph / Twitter share card, parsed Organization JSON-LD with both addresses and contact points.
- Section order: Hero, About, Our Companies, Our Approach, Leadership, News, Contact, Footer.
- Navigation: transparent at top, solid after scroll; every anchor resolves.
- Hero: one `h1`, image loaded, one-line supporting sentence, scroll cue with a visible arrow.
- About: layered main image plus emerald-ring portrait both load with descriptive alt text.
- Companies: Maihan Group, Gems + Metals divisions, all eight materials, official external link with safe new-tab attributes and screen-reader text.
- Approach: Source, Assess, Partner order.
- Leadership: order and roles match the four people on the live Maihan site, followed by the finished **Dr. K — Profile to follow** card (gold monogram, no brackets or fake details); 1 / 2 / 3-column grid with the last row centred; four portraits load; dialog full bios; focus trap, Escape, focus restore and backdrop close.
- News: three typed cards, the two official insights with dates `2026-04-30` and `2026-04-15`, undated original perspective, correct external/internal links.
- Contact: Dubai and Bangkok city photographs load in the office cards with address and phone details; deferred form hydrates near the viewport; empty-field errors; field-specific validation; error state without Resend credentials includes a working, pre-filled email link; error clears on edit; honeypot returns success without sending and resets the form; no console errors or failed requests.
- Footer: logo, both addresses, phones, email, legal links and alt text on every image.
- Responsive: no horizontal overflow at 320, 360, 390, 768, 1024, 1280, 1440 or 1920 px; menu/form hydration works on mobile; desktop navigation appears at 1024 px while tablet/mobile use the menu.
- Reduced motion: scroll-driven reveals and hero entrance animation are disabled; the menu still opens and closes.

## Links and external services

- `maihan-group.com` and its `/privacy`, `/terms`, `/compliance` pages resolve to `maihanholdings.com` (HTTP 200).
- Both `maihan-group.com/blog/...` article links and the official LinkedIn URL resolve.
- **Resend live delivery was not exercised** because no API key or verified sender belongs to this new project yet. The no-credentials error state and the honeypot success state were exercised end to end against the production build.

## Vercel

- Project: `fk219s-projects/maihan-parent-group` (`prj_UArhLbKBev2RWgRR5zpHoAOYWBLU`)
- Public production URL: https://maihan-parent-group.vercel.app
- Latest production deployment: `dpl_97ySjkvnLkZVczC7GJUoiEtxpNG6` — target Production, **Ready**, build duration 12 s (22 Dec 2026, 16:20 IST).
- SSO deployment protection was disabled for this project (`ssoProtection: null`); the URL is publicly shareable. Git fork protection remains enabled.

## Remaining client inputs and recommended additions

1. Add `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL` in Vercel, then submit a live test message from the deployed form.
2. When available, replace Dr. K’s pending-card state with the client-supplied full name, title, bio, email and photo (the raw placeholders in `content/team.ts` are not displayed publicly).
3. Optionally attach a custom domain, set `NEXT_PUBLIC_SITE_URL`, and confirm whether the existing group legal pages are the right policies for the parent site.
4. Optionally replace the licensed editorial stock photos with Maihan’s own photography as it becomes available.
