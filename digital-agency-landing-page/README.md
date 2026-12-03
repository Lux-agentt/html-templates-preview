# Northlight — Digital Agency Landing Page Template

A complete landing page for a digital agency. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto agency demos

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Agency-ready copy | **Yes — services, portfolio with filter, process, team, testimonials, pricing, FAQ, contact form written for an agency** | Generic multipurpose | Generic multipurpose |
| Weight | **~55 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Digital agency, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is above Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete agency page with real copy and every visual included, that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
digital-agency-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, portfolio filter, FAQ accordion, form validation, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── work.png        Portfolio section screenshot
│   └── pricing.png     Pricing section screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, pure CSS/SVG campaign dashboard, and a stats band (140+ projects, $48M revenue influenced, 6.2x ROAS, 96% retention)
- **Client strip** — text-based client names
- **Services** — 4 cards: Web Design, Branding, SEO, Paid Ads, each with a 3-point capability list
- **Portfolio** — 6 projects with a working category filter (All / Web Design / Branding / SEO / Paid Ads)
- **Process** — 4 steps: Discover, Plan, Build, Grow
- **Team** — 4 senior profiles
- **Testimonials** — 3 client quotes with 5-star ratings
- **Pricing** — 3 service packages (Launch $1,900/mo, Growth $3,900/mo, Scale $7,500/mo; middle tier highlighted)
- **FAQ** — accordion (one open at a time)
- **Contact** — contact details + validated project-brief form (name, email, service, budget, message)
- **Final CTA + footer** — full footer with 4 columns

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--ink-900:  #0b1f1e;   /* dark sections, footer */
--teal-700: #0f766e;   /* primary accent — buttons, links, highlights */
--teal-50:  #f0fdfa;   /* light teal surfaces */
--amber-500:#f59e0b;   /* star ratings, warm highlight */
--ink:      #0f172a;   /* body text */
--muted:    #5b6b82;   /* secondary text */
```

Change `--teal-700` (and its hover `#0b5e57` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### Agency name & copy

- Search `index.html` for **"Northlight"** and replace it with your agency name (logo appears twice: header and footer).
- All headlines, service text, project results, team bios, and testimonials are plain text in `index.html` — edit directly, no templating to learn.
- The fictional agency is "Northlight — a digital agency in Oslo". Replace the name, city, stats, and numbers with your own. **Do not keep the fictional client results as if they were yours** — swap in your real numbers before publishing.

### Portfolio

- Projects live in the `#work` section as `.work-card` elements. Each card has a `data-category` attribute (`web`, `branding`, `seo`, or `ads`) that drives the filter.
- To add a project: copy one `.work-card` block, change the title, text, meta line, and `data-category`. The filter picks it up automatically — no JS changes needed.
- To rename a filter: change the button label and its `data-filter` value, and match the `data-category` values on the cards.
- Project thumbnails are CSS gradients (`.work-thumb-a` … `.work-thumb-f` in `style.css`). Swap a gradient for your own image by replacing the `<div class="work-thumb …">` with `<img src="images/project.jpg" alt="…">`.

### Prices

- Prices are plain text in the `#pricing` section — edit the `.amount` spans directly.
- The "Most popular" badge is a `.featured-badge` paragraph inside the featured `.price-card`. Move it to another card to highlight a different tier.

### Contact form

The form is a **front-end demo**: validation runs in the browser and a success message is shown, but nothing is sent anywhere. To go live, wire the `submit` handler in `js/main.js` to your own endpoint — a form service (Formspree, Basin, Netlify Forms) or your own API. The handler is marked with a comment (`// Demo form: no backend`).

Validation rules: name (2+ characters), email (valid format), service and budget (must be chosen), message (20+ characters). Errors appear under each field and focus moves to the first invalid field.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (4/3→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~55 KB total** for `index.html` + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, portfolio filter, FAQ accordion, form validation, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
