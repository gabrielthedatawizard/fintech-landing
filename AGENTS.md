# SokoX Business — working principles

Read this before changing UI/UX. These principles were extracted from the
existing design (`app/globals.css`, `app/page.tsx`,
`components/ui/corbel-sales-dashboard.tsx`) and must be adhered to on every
change. Do not introduce a new visual language, palette, type style, or
motion style without updating this file.

## Brand naming

- Product brand: **SokoX Business** (display wordmark, titles, copy, exports).
- Package / repo slug: `sokox-business`.
- "Nasaq Housewares" (`mara@nasaqhousewares.example`) is the *sample customer
  shop* in the demo dashboard, not the product brand — keep it unless told
  otherwise.
- The abstract three-bars-and-dot mark (`BrandMark` in `app/page.tsx`,
  `public/favicon.svg`) is name-neutral: keep it during renames.

## Visual design (landing)

Current owner direction (overrides the earlier landing bullets below): reproduce
the 8B Linea template's layout, Host Grotesk typography, palette, photography,
and scroll motion. Change its copy and link destinations for SokoX Business;
keep all claims factual, remove unsupported ratings/reviews/pricing/contact
details, and leave `/dashboard` and `/demo` unchanged. The dashboard keeps its
existing SokoX palette and visual system.

- Tokens live in `@theme` in `app/globals.css`: background `#FFFFFF`, surface
  `#F4F4F6`, raised `#EAEAEC`, border `#E3E6E9`, text `#000000`, muted text
  `#6A6D78`, and one violet accent `#5700FF`.
- The accent is rationed: primary buttons, `:focus-visible` rings, active nav,
  and at most one highlighted phrase in a headline. Everything else is black,
  white, and grey. Never add decorative colour on the landing page.
- Font is Manrope (400–700) via `--font-brand`. Display type is weight 400
  with tight negative tracking (−0.04em to −0.045em); reserve 500–600 for
  labels and UI text. Body copy is 15px/1.65; descriptions are muted, 1.75.
- Eyebrows: 11px, weight 500, sentence case, muted, led by a 7px black dot.
- Shape: hairline 1px borders, 12px card radius (16px panels/photo frames),
  generous padding (20–28px), flat surfaces. Sections alternate white /
  `#F4F4F6`. Shadows only on floating elements, soft and low-opacity.
- Buttons: 52px tall (44px small), 8px radius, 12px/500 text; primary is
  violet, hover darkens via `color-mix(..., black 12%)` with a −1px lift.
- Icons: thin stroke (1.65) line icons in 38–44px tiles on the surface
  colour, 9–10px radius. No filled/duotone icon sets on the landing page.
- Layout: `max-w-[1368px]` containers with `px-6`; large desktop section
  rhythm (`padding-block: 112px`, tall min-heights) collapsing at 1100px and
  700px. Mobile stacks copy before visuals; CTAs go full-width.
- Landing story: photo-led hero, editorial product-photo gallery, a sticky
  illustrative workspace panel beside inventory/order/sales explanations,
  separate online and recorded in-store activity, three clear onboarding
  steps, FAQ, demo distinction, and a direct workspace CTA. Use local,
  credited photography; photos must not imply a real SokoX merchant affiliation.
  Mock interface panels must say they are illustrative/sample. Never add fake
  metrics, testimonials, plan names, prices, or destinations.

## Visual design (dashboard)

- Dashboard runs the Corbel template component with `palette="mono"`: glass
  panes, pill tabs and dock, hairline `--cb-line` borders, soft mesh
  background. Do not fork its token system into the landing CSS or vice versa.
- Depth comes from glass/inset rims and soft shadows (`--cb-shadow*`), not
  borders or gradients. Semantic status colours (up/down/warn/sea) are the
  only hues allowed beyond the palette.

## Motion

- Landing: 140ms ease-out transitions; content rises 8px and fades in,
  including scroll-linked reveals (`animation-timeline: view()`).
- Dashboard: calm easing only — `BACK [0.22, 1, 0.36, 1]`, `EXPO`, `IN_OUT`.
  In-code rule: "no overshoot anywhere". Things arrive fast and settle long.
- Always honour reduced motion: CSS `@media (prefers-reduced-motion: reduce)`
  on the landing page and `MotionConfig reducedMotion="user"` in the
  dashboard. New animation must degrade to none under both.

## Accessibility, i18n, responsiveness

- Every interactive element needs a visible `:focus-visible` treatment
  (2px accent/text outline), an accessible name (`aria-label`/`aria-current`
  where state matters), and large enough targets (44px+).
- Numerals/dates that could reorder in RTL get `<bdi dir="ltr">`.
- Use CSS logical properties (`margin-inline`, `inset-inline-start`, …) as
  the existing CSS does, so the layout stays direction-safe. `<html>` is
  currently `dir="ltr"` — do not hard-code left/right positioning.
- Breakpoints: landing 1100px (nav → menu, tools 4→3 columns, single-column
  features) and 700px (single-column everything, full-width hero CTAs).
  Dashboard: dock becomes a bottom bar, tab row collapses to "More" below
  1440px, pages stack under lg.

## Copy and product honesty

- Tone: calm, plain, sentence-case, clarity-first. Headlines promise calm
  and clarity ("Know what you have. Move what you make."), never hype,
  urgency, or inflated metrics.
- `/demo` is the self-contained preview: sample data and session-only edits.
  `/dashboard` uses the signed-in merchant's existing SokoX business data.
  Keep the distinction clear and never present demo figures as live data.
- Marketing visuals are mock UI built in the DOM with the same tokens and
  components as the product — never screenshots or stock UI imagery.
  Photography (Unsplash, credited in `public/images/credits.md`) is used for
  the shop/products themselves, with small glass captions.

## Data behaviour (dashboard)

- `/demo` figures are pinned to a single day (2026, October) so every number
  and date agrees. Keep derived values computed from the same seed constants.
- `/dashboard` reads inventory, sales and marketplace orders through the
  existing SokoX Supabase project and row-level security. Stock receipts use
  the existing owner-checked function. Never use sample data as a fallback.
- Preserve validation, Escape/outside-click dismissal, and focus restoration
  patterns already in the component.
