# Clarity — SaaS Landing Page Template

A clean, modern landing page for a SaaS product. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto one-pagers

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$19** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| SaaS-ready copy | **Yes — pricing toggle, FAQ, how-it-works, testimonials written for SaaS** | Generic multipurpose | Generic multipurpose |
| Weight | **~40 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **SaaS landing, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $19 is slightly *above* Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete SaaS page with real copy and every visual included, that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
saas-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, FAQ accordion, pricing toggle, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── features.png    Features section screenshot
│   └── pricing.png     Pricing section screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, and a pure CSS/SVG dashboard mockup
- **Logo strip** — text-based client logos
- **Features** — 6 cards with inline SVG icons
- **How it works** — 3 steps
- **Pricing** — 3 tiers (middle tier highlighted) with a working monthly/yearly toggle
- **Testimonials** — 3 customer cards
- **FAQ** — accordion (one open at a time)
- **Final CTA + footer** — full footer with 4 columns

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--navy-900: #0a1628;   /* dark sections, footer */
--blue-600: #2563eb;   /* primary accent — buttons, links, highlights */
--blue-50:  #eff6ff;   /* light blue surfaces */
--ink:      #0f172a;   /* body text */
--muted:    #5b6b82;   /* secondary text */
```

Change `--blue-600` (and its hover `#1d4ed8` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### Product name & copy

- Search `index.html` for **"Clarity"** and replace it with your product name (logo appears twice: header and footer).
- All headlines, feature text, pricing, and testimonials are plain text in `index.html` — edit directly, no templating to learn.
- The fictional product is "Clarity — analytics for growing teams". Replace the tagline, stats, and numbers with your own.

### Prices & billing toggle

- Prices live in `index.html` as `data-monthly` / `data-yearly` attributes on each `.amount` span, e.g. `<span class="amount" data-monthly="29" data-yearly="23">29</span>`.
- The billing note text uses `data-note-monthly` / `data-note-yearly` on the `.price-note` element.
- The "Save 20%" badge in the toggle is plain text — update it to match your real discount.

### Dashboard mockup

The hero mockup is **pure CSS + inline SVG** (chart line, stat cards, funnel bars). It is a placeholder, not a real product screenshot — and unlike Porto/Canvas demo media, **it is included in the download and renders with zero extra files**. Every visual in this template is built the same way: CSS gradients, inline SVG icons, and one inline SVG data-URI checkmark. There are no external images to hunt down, no broken demo links, and nothing to re-license.

To use your own product screenshot:

1. Take a screenshot of your product dashboard (about 920×420 works best).
2. Replace the whole `<div class="mockup">…</div>` block in `index.html` with `<img src="images/dashboard.png" alt="…">`.
3. Add a little styling, e.g. `border-radius: 16px 16px 0 0; box-shadow: var(--shadow-lg);`.

The same applies to the text-only logo strip — swap the company names for your real customers (or their logo images).

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (3→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~40 KB total** for `index.html` + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is 110 lines of vanilla code for the mobile menu, FAQ accordion, pricing toggle, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
