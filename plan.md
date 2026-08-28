# Madar Technology Organization — Website Implementation Plan

## 1. Brand Identity Analysis (derived from `madar-logo.png`)

**Logo facts (verified):**
- 1024×1024 opaque PNG, RGB, baked dark-navy background (~`#0e1430` with subtle vignette).
- Central emblem = **wireframe globe** (white nodes + faint connecting lines → network / global connectivity / neural mesh).
- Encircling **tilted orbit ring** (Saturn/atom motif):
  - upper arc = **metallic gold** with etched circuit lines → prestige + technology.
  - lower arc = **electric purple** → wisdom + tech.
  - small 4-point sparkle stars at the ring ends (purple glow).
- Wordmark below: "MaDar" (bold lavender purple) + "Academy" (white). Sub-line Arabic "منظمة مدار التقنية" (white, elegant).

**Brand read:** Futuristic · Academic · Professional · Tech-forward · Premium · Saudi.
**Dual symbolism:** Gold (traditional value / prestige) + Purple (wisdom / technology) balance heritage with modern tech. Orbit = cycles of learning / orbiting a core of knowledge.

**Rule honored:** the site visual identity must *originate* from this logo — no unrelated palette.

---

## 2. Visual Direction

"Saudi technology org + cybersecurity lab + innovation community + technical academy + research project ecosystem."
Feel: **Premium, Futuristic, Trustworthy, Technical, Saudi, Human, Ambient, Memorable.**
Constraints from prompt: minimal-but-rich, dark/light balanced, elegant, no childish/no excessive neon/no generic AI-template/no over-glassmorphism/no giant meaningless text. Dark is the *primary* theme; light is optional/secondary.

---

## 3. Color Palette (final CSS tokens)

### Dark theme (primary)
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#070b18` | page base (unified deeper navy) |
| `--bg-elev` | `#0e1530` | cards / surfaces |
| `--bg-elev-2` | `#141d40` | raised surfaces |
| `--border` | `rgba(255,255,255,.08)` | hairlines / glass edges |
| `--brand-purple` | `#7b2cbf` | primary brand, buttons, active states, headings |
| `--brand-purple-bright` | `#9d4edd` | glows, CTA hovers, gradients |
| `--brand-violet` | `#b39ddb` | secondary text, accents (logo "MaDar") |
| `--brand-gold` | `#d4af37` | premium accents, icons, orbit echo |
| `--brand-gold-bright` | `#e9c96a` | gold glow / highlight |
| `--text` | `#eef1f8` | primary text |
| `--text-muted` | `#9aa6c4` | secondary text |
| `--glow-purple` | `rgba(123,44,191,.35)` | soft radial glows |
| `--grad-brand` | `linear-gradient(135deg,#7b2cbf,#d4af37)` | *sparingly*: hero glow, CTA, section numbers |

### Light theme (derived, professional)
| Token | Hex |
|---|---|
| `--bg` | `#f6f7fb` |
| `--bg-elev` | `#ffffff` |
| `--bg-elev-2` | `#eef1f8` |
| `--border` | `rgba(7,11,24,.10)` |
| `--brand-purple` | `#6a23a8` (deepened for contrast) |
| `--brand-gold` | `#b8902b` |
| `--text` | `#0e1530` |
| `--text-muted` | `#4a5577` |

**Gradient discipline:** purple→gold only on hero glow, primary CTA, and section numerals. Everything else flat/solid.

---

## 4. Typography

- **Arabic (RTL):** `IBM Plex Sans Arabic` (300/400/500/600/700) — institutional + technical. Fallback `Noto Kufi Arabic`.
- **Latin (LTR):** `Inter` (body, 400/500/600) + `Sora` or `Space Grotesk` (display/headings, geometric like logo "MaDar").
- Loaded via Google Fonts with `display=swap`, limited weights for performance.
- Fluid type scale via `clamp()`; base 16px, no tiny type on mobile.

---

## 5. Logo Usage & Derived Assets

The logo has a baked background, so I will **derive** (not redraw) assets with Python/PIL to preserve identity:
1. `logo-full.png` — original, used in hero + footer on matching navy surface.
2. `logo-emblem.png` — transparent-background emblem (globe + orbit ring) extracted by keying the navy bg → used in **sticky header**, **loading screen**, **mobile nav**, **favicon**, **social preview**.
3. `favicon.ico/.png` — emblem on navy tile (multi-size).
4. `og-image.png` — hero-style social card (emblem + wordmark + tagline).
No recoloring/stretching/skewing. Emblem stays gold+purple+white exactly as supplied.

---

## 6. Tech Stack (recommendation)

**Recommended: zero-build Vanilla HTML + CSS + JS**, organized into assets:
- `index.html` (single premium scrolling page, all sections as anchors per prompt §47)
- `assets/css/` (tokens, base, components, sections, rtl, themes, animations)
- `assets/js/` (i18n, theme, nav/scroll-spy, counters, filters, modal, observers, form)
- `assets/data/` (JS/JSON content layer: `team.js`, `projects.js`, `testimonials.js`, `achievements.js`, `future.js`, `domains.js`, `stack.js`, `social.js`, `i18n.js`)
- `assets/img/` (derived logo assets, SVG icons)

**Why vanilla:** prompt demands *fast*, *no unnecessary libraries*, *premium custom feel*, easy preview/host, full control of RTL/LTR + themes + animations, and a CMS-ready data layer (data-driven components, not hard-coded cards). Astro/React would add build weight with little benefit here. Open to Astro if you prefer a build pipeline.

---

## 7. Pages / Sections Inventory (mapped to prompt)

Single-page site with sticky nav anchors (prompt §47 order):
1. Loading / logo reveal
2. Sticky nav (Home, About, Programs, Projects, Team, Achievements, Testimonials, Future Vision, Contact) + **Join Madar** CTA + lang switch + theme toggle
3. Hero (orbital/grid/particle canvas, restrained)
4. Impact statistics (animated counters)
5. About Madar (Learn→Build→Collaborate→Impact methodology)
6. Mission & Vision (two distinct blocks)
7. Technology Domains ("What We Explore" — 15 interactive cards)
8. Programs (Ethical Hacking feature)
9. Ethical Hacking Impact (theme analysis + quote cards)
10. Projects (5 R&D cards + filters + detail modal)
11. Technology Stack (ecosystem)
12. Team (male/female groups, filters, expandable profiles)
13. Achievements
14. Future Projects ("What Comes Next" — 8 initiatives, clearly labelled planned)
15. Future Vision (cinematic roadmap 2026→2030+)
16. Community
17. Join Madar CTA
18. Contact (form + social)
19. Footer (premium)

Plus: **Project detail modal** (§48) and **team profile expand** (§25).

---

## 8. Components & Data Models (CMS-ready)

All content lives in `assets/data/*` as plain objects/arrays rendered by small JS render functions.
- **TeamMember**: `{ id, name, nameEn, group:'male'|'female', role, university, major, skills[], track, links:{linkedin?,github?,portfolio?}, initials }` — initials/abstract monogram avatar (no fake photos), no private data.
- **Project**: `{ id, code, name, subtitle, category[], description, problem, solution, architecture[], features[], tech[], status, team[], github?, tags[] }`
- **Testimonial**: `{ quote, quoteEn, role, anonymous? }` — cleaned authentic feedback only.
- **Achievement / FutureInitiative / Domain / StackItem / SocialLink / i18n strings**.
Project + team filters are pure client-side array filtering with animated layout.

---

## 9. Interactions & Animations

- Page load: logo reveal, fade-in, hero text stagger, subtle orbital motion.
- Scroll: IntersectionObserver section reveals, parallax glow, number counters (0→value), timeline draw, scroll-progress bar, active-section nav indicator.
- Hover: magnetic/arrow buttons, card elevation + border glow, icon micro-anim, tech chips.
- Nav: smooth scroll, sticky transform, animated hamburger, language/theme switches persisted in `localStorage`.
- All gated by `prefers-reduced-motion` (instant, no transforms).

---

## 10. i18n & RTL

- `i18n.js` holds AR + EN strings; `dir="rtl"`/`dir="ltr"` on `<html>` toggled; `lang` attr updated.
- Arabic typography + numerals formatting; English natural/institutional copy.
- Layout uses logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`) so LTR/RTL flip automatically; no mechanical mirroring.

---

## 11. Theming

- CSS custom properties on `:root` + `[data-theme="light"]`. Toggle persists; preserves contrast/hierarchy; both derived from logo palette.

---

## 12. SEO / Perf / A11y / Security

- Arabic + English `<title>`/`<meta description>`, Open Graph, Twitter, canonical, `sitemap.xml`, `robots.txt`, JSON-LD structured data, favicon.
- Perf: system/Google fonts with swap, lazy reveal, lightweight canvas (capped particles), no heavy 3D, minified-ready CSS/JS.
- A11y: semantic HTML, skip-link, keyboard nav, visible focus, alt text, ARIA on interactive widgets, reduced-motion.
- Security/Privacy: contact form client-validated; submission posts to a **configurable endpoint placeholder** (no API keys/secrets in frontend); never expose personal phones/emails; only public profile links.

---

## 13. Build Order (milestones)

1. Scaffold files, design tokens, fonts, derived logo assets.
2. Data layer (`assets/data/*`) + i18n strings (AR/EN).
3. Layout shell: nav, hero, footer, theme + lang switches, loading screen.
4. Content sections in §47 order (About → Vision → Domains → Programs → EH Impact → Projects → Stack → Team → Achievements → Future → Future Vision → Community → Join → Contact).
5. Interactions: observers, counters, filters, modal, scroll-spy, progress, reduced-motion.
6. RTL/LTR pass, responsive pass (desktop→mobile, no horizontal scroll).
7. SEO/perf/a11y/security pass; quality checklist (§51).
8. Local preview + self-review; deliver.

---

## 14. Open Decisions (need your nod)

- **Stack:** Vanilla (recommended) vs Astro vs React.
- **Contact form backend:** configurable endpoint placeholder (recommended) vs mailto vs Formspree slot.
- **Project detail:** in-page modal (recommended, §48) vs separate pages.

## 15. Verification

Run a local static server, preview in-app, check: responsive (desktop/tablet/mobile), RTL+AR, LTR+EN, theme toggle, lang toggle, project/team filters, counters, modal, form validation, no console errors, no broken links, no missing images, reduced-motion. Then report.
