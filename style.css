/*
  Emmanuel Fulfilled: site styles
  Layout: a floating pill nav, a centred hero (monogram, name, CTAs, links, local time),
  an About card with a "Right now" panel, filterable project cards with detail pop-ups,
  the CV set as a sheet with a date gutter, and a contact card.
  Light is the default theme; dark follows the device, or the toggle in the nav.
*/

/* ---------- Design tokens ---------- */

:root {
  --bg: #FAFAFC;
  --surface: #FFFFFF;
  --surface-2: #F4F5F9;
  --ink: #111827;
  --muted: #4B5563;
  --line: #E5E7EB;
  --line-strong: #D1D5DB;

  --accent: #1F4FC9;          /* links and accent text */
  --primary: #2563EB;         /* primary button */
  --primary-hover: #1F4FC9;
  --on-primary: #FFFFFF;

  --lavender: #EEF0FF;
  --lavender-line: #DDE1FB;
  --sand: #FDF6E7;
  --sand-line: #F1E2BF;
  --gold: #E3A63A;
  --gold-ink: #7A4F0A;        /* gold-toned text that stays readable on light surfaces */

  /* The ring uses the brand colours as given. The text gradient ends on a deeper
     gold so the headline keeps enough contrast on the light background. */
  --ring-from: #2563EB;
  --ring-to: #E3A63A;
  --grad-from: #1F4FC9;
  --grad-to: #A8690F;

  --nav-bg: rgba(255, 255, 255, 0.74);
  --nav-line: rgba(17, 24, 39, 0.08);
  --float: 0 12px 32px -16px rgba(17, 24, 39, 0.22);
  --modal: 0 32px 80px -24px rgba(17, 24, 39, 0.4);
  --scrim: rgba(17, 24, 39, 0.42);

  --font-display: "Bricolage Grotesque", "Avenir Next", "Segoe UI", system-ui, sans-serif;
  --font-body: "Figtree", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --font-mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --radius: 18px;
  --radius-lg: 24px;
  --content: 1120px;
  --gutter: 16px;
  --nav-space: 96px;          /* room left above a section when jumping to it */

  color-scheme: light;
}

@media (min-width: 720px) {
  :root { --gutter: 32px; }
}

/* Dark mode follows the device setting unless the visitor picked light */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0B0F19;
    --surface: #121826;
    --surface-2: #182033;
    --ink: #E7EAF1;
    --muted: #A3ACBD;
    --line: #252E40;
    --line-strong: #344057;
    --accent: #8AB4FF;
    --primary: #2563EB;
    --primary-hover: #3B74F0;
    --on-primary: #FFFFFF;
    --lavender: #151A31;
    --lavender-line: #262D4F;
    --sand: #1F1A10;
    --sand-line: #3A3020;
    --gold: #ECB453;
    --gold-ink: #F2C877;
    --ring-from: #5B8CFF;
    --ring-to: #ECB453;
    --grad-from: #8AB4FF;
    --grad-to: #ECB453;
    --nav-bg: rgba(18, 24, 38, 0.74);
    --nav-line: rgba(231, 234, 241, 0.1);
    --float: 0 12px 32px -16px rgba(0, 0, 0, 0.7);
    --modal: 0 32px 80px -24px rgba(0, 0, 0, 0.8);
    --scrim: rgba(3, 6, 12, 0.66);
    color-scheme: dark;
  }
}

/* An explicit data-theme="dark" on <html> (set by the toggle) wins over the device setting */
:root[data-theme="dark"] {
  --bg: #0B0F19;
  --surface: #121826;
  --surface-2: #182033;
  --ink: #E7EAF1;
  --muted: #A3ACBD;
  --line: #252E40;
  --line-strong: #344057;
  --accent: #8AB4FF;
  --primary: #2563EB;
  --primary-hover: #3B74F0;
  --on-primary: #FFFFFF;
  --lavender: #151A31;
  --lavender-line: #262D4F;
  --sand: #1F1A10;
  --sand-line: #3A3020;
  --gold: #ECB453;
  --gold-ink: #F2C877;
  --ring-from: #5B8CFF;
  --ring-to: #ECB453;
  --grad-from: #8AB4FF;
  --grad-to: #ECB453;
  --nav-bg: rgba(18, 24, 38, 0.74);
  --nav-line: rgba(231, 234, 241, 0.1);
  --float: 0 12px 32px -16px rgba(0, 0, 0, 0.7);
  --modal: 0 32px 80px -24px rgba(0, 0, 0, 0.8);
  --scrim: rgba(3, 6, 12, 0.66);
  color-scheme: dark;
}

/* ---------- Base ---------- */

*, *::before, *::after { box-sizing: border-box; }

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  scroll-padding-top: var(--nav-space);
}
/* Stop the page scrolling behind an open project pop-up */
html:has(dialog[open]) { overflow: hidden; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4 { margin: 0; text-wrap: balance; }
p, ul, ol, dl, dd, figure { margin: 0; }
ul, ol { padding: 0; }
strong { font-weight: 700; }
img, svg { max-width: 100%; }
button { font: inherit; color: inherit; }
[hidden] { display: none !important; }

a { color: var(--accent); text-decoration-thickness: 1px; text-underline-offset: 3px; }
a:hover { text-decoration-thickness: 2px; }

:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 6px; }

.sprite { position: absolute; width: 0; height: 0; overflow: hidden; }
.icon { width: 1.15em; height: 1.15em; flex: none; }

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.skip {
  position: absolute;
  left: max(16px, env(safe-area-inset-left, 0px));
  top: calc(env(safe-area-inset-top, 0px) + 8px);
  z-index: 60;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--primary);
  color: var(--on-primary);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}
.skip:focus { transform: none; }

/* ---------- Shared pieces ---------- */

.eyebrow {
  color: var(--accent);
  font: 700 0.78rem/1.3 var(--font-body);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.label {
  color: var(--muted);
  font: 600 0.75rem/1.3 var(--font-body);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 11px 22px;
  border: 1px solid transparent;
  border-radius: 999px;
  font: 600 1rem/1.2 var(--font-body);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}
.btn:hover { transform: translateY(-1px); text-decoration: none; }
.btn--sm { min-height: 40px; padding: 8px 16px; font-size: 0.92rem; }
.btn--primary { background: var(--primary); color: var(--on-primary); }
.btn--primary:hover { background: var(--primary-hover); }
.btn--outline { background: var(--surface); color: var(--ink); border-color: var(--line-strong); }
.btn--outline:hover { border-color: var(--accent); color: var(--accent); }
.btn[aria-busy="true"] { opacity: 0.7; cursor: progress; }

.icon-btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.icon-btn:hover { border-color: var(--accent); color: var(--accent); }

.more { font-weight: 600; text-decoration: none; }
.more:hover { text-decoration: underline; }

.chips { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; }
.chips li {
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--lavender);
  color: var(--accent);
  font: 500 0.8rem/1.25 var(--font-mono);
}
.chips--plain li {
  padding: 5px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: 500 0.875rem/1.3 var(--font-body);
}

.pill {
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--sand);
  border: 1px solid var(--sand-line);
  color: var(--gold-ink);
  font: 700 0.68rem/1 var(--font-body);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.tag {
  padding: 4px 7px;
  border: 1px solid var(--line-strong);
  border-radius: 4px;
  color: var(--muted);
  font: 600 0.68rem/1 var(--font-body);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.points { display: grid; gap: 8px; padding-left: 1.15em; }
.points li { padding-left: 2px; }
.points li::marker { color: var(--primary); }

/* ---------- Floating pill navigation ---------- */

.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  padding: max(12px, env(safe-area-inset-top, 0px)) var(--gutter) 0;
  pointer-events: none;   /* only the pill itself takes clicks */
}

.pill-nav {
  pointer-events: auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  max-width: 1040px;
  margin: 0 auto;
  padding: 7px 7px 7px 22px;
  border: 1px solid var(--nav-line);
  border-radius: 999px;
  background: var(--nav-bg);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
  backdrop-filter: saturate(160%) blur(14px);
  box-shadow: var(--float);
}

.brand {
  justify-self: start;
  color: var(--ink);
  font: 700 1rem/1.2 var(--font-display);
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
}

.nav-links { display: flex; gap: 2px; list-style: none; }
.nav-links a {
  display: block;
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
}
.nav-links a:hover { color: var(--ink); background: var(--surface-2); }
.nav-links a[aria-current="true"] { color: var(--ink); background: var(--lavender); }

.nav-actions { justify-self: end; display: flex; align-items: center; gap: 8px; }
/* The theme button and project filters only work with JavaScript. The <head> script
   adds .js straight away, so they're in place from the first paint. */
html:not(.js) .theme-toggle,
html:not(.js) .filters { display: none; }
.theme-toggle .icon--sun { display: none; }
.theme-toggle[aria-pressed="true"] .icon--moon { display: none; }
.theme-toggle[aria-pressed="true"] .icon--sun { display: block; }

@media (max-width: 759px) {
  :root { --nav-space: 16px; }
  .topbar { position: static; }
  .pill-nav {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px 8px;
    padding: 8px 8px 6px 18px;
    border-radius: 22px;
  }
  .nav-links { grid-column: 1 / -1; grid-row: 2; justify-content: space-between; margin-left: -10px; }
  .nav-links a { padding: 8px 10px; }
}
@media (max-width: 419px) {
  .nav-cv__long {   /* keeps "Download my CV" as the spoken name, shows "CV" */
    position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
  }
}

/* ---------- Hero ---------- */

.hero {
  display: grid;
  justify-items: center;
  gap: 18px;
  max-width: 880px;
  margin: 0 auto;
  padding: clamp(56px, 9vw, 112px) var(--gutter) clamp(48px, 7vw, 88px);
  text-align: center;
}

.hero__emblem {
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
  margin-bottom: 6px;
  border: 3px solid transparent;
  border-radius: 50%;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    linear-gradient(135deg, var(--ring-from), var(--ring-to)) border-box;
  color: var(--ink);
  font: 800 1.95rem/1 var(--font-display);
  letter-spacing: -0.04em;
}

.hero__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.5rem, 6.4vw + 0.4rem, 4.75rem);
  line-height: 1.02;
  letter-spacing: -0.035em;
}

/* The name always sits on its own line, so the headline keeps the same height
   whether or not the display font has loaded yet (no layout shift) */
.grad-text {
  display: block;
  width: fit-content;
  margin-inline: auto;
  padding-bottom: 0.06em;   /* room for descenders inside the clipped gradient */
  background: linear-gradient(100deg, var(--grad-from) 30%, var(--grad-to) 72%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
@media (forced-colors: active) {
  .grad-text { background: none; color: CanvasText; -webkit-text-fill-color: currentColor; }
}

.hero__subtitle { color: var(--ink); font-size: clamp(1.1rem, 1.6vw, 1.3rem); font-weight: 600; }
.hero__bio { max-width: 62ch; color: var(--muted); font-size: 1.08rem; }

.tech-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; padding-top: 4px; list-style: none; }
.tech-pills li {
  padding: 7px 15px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.2;
}

.hero__ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; padding-top: 10px; }

.hero__links { display: flex; justify-content: center; gap: 10px; padding-top: 6px; list-style: none; }
.icon-link {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink);
  transition: border-color 0.15s ease, color 0.15s ease;
}
.icon-link .icon { width: 20px; height: 20px; }
.icon-link:hover { border-color: var(--accent); color: var(--accent); }

.hero__time {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font-size: 0.92rem;
  font-variant-numeric: tabular-nums;
}
.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold);
  animation: pulse 2.4s ease-out infinite;
}
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--gold) 55%, transparent); }
  70%, 100% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--gold) 0%, transparent); }
}

/* ---------- Page sections ---------- */

.section {
  max-width: calc(var(--content) + 2 * var(--gutter));
  margin: 0 auto;
  padding: clamp(56px, 8vw, 104px) max(var(--gutter), env(safe-area-inset-right, 0px)) 0 max(var(--gutter), env(safe-area-inset-left, 0px));
}

h2 {
  font-family: var(--font-display);
  font-weight: 750;
  font-size: clamp(2rem, 3.4vw, 2.7rem);
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.section__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 32px;
  padding-bottom: clamp(22px, 3vw, 32px);
}
.section__intro { display: grid; gap: 10px; min-width: 0; }
.section__lede { max-width: 58ch; color: var(--muted); }

/* ---------- About card with "Right now" ---------- */

.about-card {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: clamp(28px, 5vw, 64px);
  padding: clamp(24px, 4.5vw, 56px);
  border: 1px solid var(--lavender-line);
  border-radius: var(--radius-lg);
  background: var(--lavender);
}
@media (max-width: 859px) {
  .about-card { grid-template-columns: minmax(0, 1fr); }
}
.about-card__text { display: grid; align-content: start; gap: 16px; }
.about-card__text h2 { margin-bottom: 4px; }
.about-card__text p { max-width: 62ch; }
.about__aside { color: var(--muted); }

.now {
  align-self: start;
  padding: 22px 22px 8px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}
.now__title { padding-bottom: 12px; }
.now__item {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr);
  gap: 12px;
  padding-block: 12px;
  border-top: 1px solid var(--line);
}
.now__item dt {
  padding-top: 3px;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.now__item dd { font-size: 0.97rem; line-height: 1.5; }

/* The GPA gets its own sand tile with a big number */
.now__item--gpa {
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  margin-bottom: 4px;
  padding: 14px 16px 16px;
  border: 1px solid var(--sand-line);
  border-radius: 14px;
  background: var(--sand);
}
.now__item--gpa dd { display: grid; gap: 4px; }
.now__big {
  color: var(--ink);
  font: 800 clamp(2.4rem, 4vw, 3rem)/1 var(--font-display);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.now__of { color: var(--gold-ink); font-size: 0.45em; font-weight: 700; letter-spacing: 0; }

@media (max-width: 379px) {
  .now { padding-inline: 16px; }
  .now__item { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}

/* ---------- Projects ---------- */

.filters { display: flex; flex-wrap: wrap; gap: 8px; padding-bottom: 24px; }
.filter {
  min-height: 40px;
  padding: 8px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.filter:hover { border-color: var(--accent); }
.filter[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: var(--bg); }

.project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
@media (max-width: 759px) {
  .project-grid { grid-template-columns: minmax(0, 1fr); }
}

.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: clamp(20px, 2.6vw, 28px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color 0.2s ease;
}
.card:hover { border-color: var(--line-strong); }

.card__meta {
  display: flex;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}
.card__meta > * + *::before { content: "·"; padding-inline: 8px; }

.card__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font: 700 1.35rem/1.15 var(--font-display);
  letter-spacing: -0.01em;
}
.card__sub { margin-top: -4px; color: var(--muted); }
.card__desc { color: var(--ink); }

.card__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  margin-top: auto;
  padding-top: 6px;
}

/* Featured project: full width, sand surface, big metric on the right */
.card--featured {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 28px clamp(28px, 5vw, 64px);
  padding: clamp(24px, 4vw, 44px);
  border-color: var(--sand-line);
  background: var(--sand);
}
.card--featured:hover { border-color: var(--gold); }
@media (max-width: 859px) {
  .card--featured { grid-template-columns: minmax(0, 1fr); }
}
.card__main { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.card--featured .card__title { font-size: clamp(1.6rem, 2.6vw, 2.1rem); }
.card--featured .card__title .pill { background: var(--surface); }
.card__side { display: flex; flex-direction: column; justify-content: space-between; gap: 20px; min-width: 0; }

.stat {
  display: grid;
  gap: 6px;
  padding: 20px 22px;
  border: 1px solid var(--sand-line);
  border-radius: 16px;
  background: var(--surface);
}
.stat strong {
  color: var(--accent);
  font: 800 clamp(2.6rem, 5vw, 3.6rem)/1 var(--font-display);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.stat span { max-width: 32ch; color: var(--muted); font-size: 0.95rem; }

/* Earlier projects: lighter, outlined cards so they sit below the main ones */
.earlier { display: grid; gap: 16px; margin-top: clamp(36px, 5vw, 56px); }
.earlier__title {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line-strong);
  font: 700 1.2rem/1.2 var(--font-display);
}
.earlier__list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
@media (max-width: 759px) {
  .earlier__list { grid-template-columns: minmax(0, 1fr); }
}
.card--compact { gap: 10px; padding: 20px 22px; background: transparent; }
.card--compact .card__title { font-size: 1.12rem; }

/* ---------- Project detail pop-ups ---------- */

.dialog {
  width: min(620px, calc(100% - 32px));
  max-height: min(86vh, 780px);
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--modal);
  overflow: auto;
  overscroll-behavior: contain;
}
.dialog::backdrop {
  background: var(--scrim);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}
.dialog__inner { display: grid; gap: 14px; padding: clamp(22px, 4vw, 32px); }
.dialog__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding-bottom: 4px; }
.dialog__head > div { display: grid; gap: 6px; }
.dialog__title { font: 700 clamp(1.4rem, 3vw, 1.7rem)/1.15 var(--font-display); letter-spacing: -0.015em; }
.dialog__close { margin: -4px -4px 0 0; }
.dialog .label { padding-top: 4px; }

/* ---------- CV sheet ---------- */

.sheet {
  display: grid;
  gap: clamp(40px, 5vw, 56px);
  padding: clamp(22px, 4.5vw, 56px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.cv-block { display: grid; gap: 22px; min-width: 0; }
.cv-block__title {
  padding-bottom: 10px;
  border-bottom: 2px solid var(--ink);
  font: 700 1.3rem/1.2 var(--font-display);
  letter-spacing: -0.01em;
}

/* Each entry: dates in a left gutter, everything else in the right column */
.entries { display: grid; gap: 28px; list-style: none; }
.entries--tight { gap: 22px; }
.entry {
  display: grid;
  grid-template-columns: 9.75rem minmax(0, 1fr);
  align-items: start;
  gap: 6px 28px;
}
.entry > * { grid-column: 2; min-width: 0; }
.entry > .entry__when { grid-column: 1; grid-row: 1; }
@media (max-width: 639px) {
  .entry { grid-template-columns: minmax(0, 1fr); }
  .entry > *,
  .entry > .entry__when { grid-column: 1; grid-row: auto; }
}
.entry__when {
  padding-top: 2px;
  color: var(--muted);
  font-size: 0.92rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.entry h4 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font: 650 1.0625rem/1.35 var(--font-body);
}
.entry h4 a { color: var(--ink); text-decoration-color: var(--line-strong); }
.entry h4 a:hover { color: var(--accent); text-decoration-color: currentColor; }
.entry__org { color: var(--muted); }
.entry p { max-width: 68ch; }
.entry .label { padding-top: 8px; }

/* Skills: two side-by-side groups under one heading */
.cv-block--skills {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 28px clamp(28px, 5vw, 64px);
}
.cv-block--skills > .cv-block__title { grid-column: 1 / -1; }
@media (max-width: 799px) {
  .cv-block--skills { grid-template-columns: minmax(0, 1fr); }
}
.skills__group { display: grid; align-content: start; gap: 16px; min-width: 0; }

.skill-rows {
  display: grid;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  align-items: baseline;
  gap: 14px 16px;
}
.skill-rows dt { font-weight: 600; font-size: 0.95rem; }
@media (max-width: 479px) {
  .skill-rows { grid-template-columns: minmax(0, 1fr); row-gap: 6px; }
  .skill-rows dd + dt { margin-top: 8px; }
}

.core { display: grid; gap: 14px; list-style: none; }
.core li { display: grid; gap: 2px; }
.core strong { font-weight: 650; }
.core span { color: var(--muted); font-size: 0.97rem; }

/* ---------- Contact ---------- */

.contact-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  align-items: start;
  gap: 28px clamp(32px, 6vw, 80px);
  padding: clamp(24px, 4.5vw, 56px);
  border: 1px solid var(--lavender-line);
  border-radius: var(--radius-lg);
  background: var(--lavender);
}
@media (max-width: 859px) {
  .contact-card { grid-template-columns: minmax(0, 1fr); }
}
.contact__text { display: grid; gap: 14px; }
.contact__text p { max-width: 46ch; font-size: 1.08rem; }

.contact__list { display: grid; list-style: none; }
.contact__list li {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px 16px;
  padding-block: 16px;
  border-top: 1px solid var(--lavender-line);
}
.contact__list li:last-child { border-bottom: 1px solid var(--lavender-line); }
.contact__list .v {
  min-width: 0;
  color: var(--ink);
  font-size: 1.05rem;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.contact__list .v:hover { color: var(--accent); text-decoration: underline; }
.contact__list .v--wide { grid-column: span 2; }
@media (max-width: 479px) {
  .contact__list li { grid-template-columns: minmax(0, 1fr) auto; }
  .contact__list .label,
  .contact__list .v--wide { grid-column: 1 / -1; }
}

/* ---------- Footer ---------- */

.site-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  max-width: calc(var(--content) + 2 * var(--gutter));
  margin: clamp(56px, 8vw, 96px) auto 0;
  padding: 24px var(--gutter) max(32px, env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.9rem;
}
.site-footer a { color: var(--ink); text-decoration: none; }
.site-footer a:hover { color: var(--accent); text-decoration: underline; }

/* ---------- Motion preferences ---------- */

@media (prefers-reduced-motion: reduce) {
  .live-dot { animation: none; }
  .btn, .icon-btn, .icon-link, .filter, .card { transition: none; }
  .btn:hover { transform: none; }
}
