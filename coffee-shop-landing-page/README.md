# Ember Roast — Coffee Shop Landing Page Template

A warm, complete landing page for a coffee shop or small roastery. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original. "Ember Roast" is a fictional coffee house — the address, phone number, prices, and reviews are placeholders. Replace them with your own.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto coffee demos

An honest comparison (theme prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Coffee-ready copy | **Yes — menu with prices, hours, roast process, table booking, written for a coffee shop** | Generic multipurpose | Generic multipurpose |
| Weight | **~60 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Coffee shop landing, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is above Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete coffee-shop page with real copy (a priced menu, opening hours, a roasting story, a working reservation form) and every visual included, that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
coffee-shop-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, menu filter, gallery lightbox,
│                       reservation validation, FAQ accordion,
│                       reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── menu.png        Menu section screenshot
│   └── reservation.png Reservation form screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, star rating, today's hours, and a pure CSS/SVG coffee-cup illustration
- **Hours strip** — opening hours at a glance (Mon–Fri / Sat / Sun)
- **Our craft** — roastery story, 3-step roasting process (Source → Roast → Brew), bean stats
- **Menu** — filterable tabs: Coffee (8 drinks), Non-coffee (6 drinks), Pastry (6 items), all with real prices and tags
- **Gallery** — 6 CSS/SVG tiles with a working lightbox (click or Enter, Esc to close)
- **Testimonials** — 3 customer cards with star ratings
- **Visit us** — address, hours table, contact, and a stylised CSS/SVG map placeholder
- **Reservation form** — name, email, date (no past dates), time, guests, notes, with inline validation and an on-page confirmation
- **FAQ** — accordion (one open at a time)
- **Final CTA + footer** — full footer with hours, links, and contact

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--espresso-900: #2b1d16;   /* dark sections, footer */
--copper-500:   #b26a35;   /* primary accent — buttons, links, highlights */
--cream-50:     #faf6f0;   /* light cream surfaces */
--ink:          #2b1d16;   /* body text */
--muted:        #6f5d4f;   /* secondary text */
```

Change `--copper-500` (and its hover `#a85f2a` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### Shop name & copy

- Search `index.html` for **"Ember Roast"** and replace it with your shop name (logo appears twice: header and footer, plus the map label).
- Replace the fictional address (214 Maple Lane, Portland, OR), phone number, and email with your real ones — they appear in the Visit section, the final CTA, and the footer.
- All headlines, menu items, prices, testimonials, and FAQ answers are plain text in `index.html` — edit directly, no templating to learn.

### Menu

- Menu items live in `#menuGrid` as `<article class="menu-item" data-category="coffee">` blocks. To add an item, copy a block, change the name, description, price, and tag, and set `data-category` to `coffee`, `non-coffee`, or `pastry`.
- To rename or add a tab, add a `<button class="tab-btn" data-filter="...">` in `.menu-tabs` and use the same value in `data-category`. The filter logic in `js/main.js` needs no changes.
- Prices are plain text in each item's `<span class="price">` — edit directly.

### Gallery & map

- The gallery tiles are **pure CSS gradients + inline SVG** (cup, beans, pour-over, window, pastry, bean bag). They are placeholders, not real photos — and unlike Porto/Canvas demo media, **they are included in the download and render with zero extra files**.
- To use your own photos: replace each `<span class="gallery-art">…</span>` block with `<img src="images/photo.jpg" alt="…">`. The captions and lightbox keep working — the lightbox copies the tile's inner content, so an `<img>` shows up enlarged automatically.
- The map is a stylised SVG placeholder. Replace the whole `<div class="map-placeholder">…</div>` block with a Google Maps embed (`<iframe src="https://www.google.com/maps/embed?...">`) or your own map image.

### Reservation form — connecting a real backend

The form is a front-end demo: it validates (name, email format, date not in the past, time, guests) and shows an on-page confirmation, but **nothing is sent to a server**. To take real bookings, point the form at your booking tool. Two common options:

1. **Form service (easiest):** add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` and remove the `novalidate` handling in `js/main.js` (or keep the JS validation and submit via `fetch`).
2. **Booking platform:** replace the form section with your Resy / OpenTable / SevenRooms embed snippet and link the "Book a table" buttons to it.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (3→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~60 KB total** for `index.html` + `style.css` + `main.js` (before photos you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, menu filter, gallery lightbox, reservation validation, FAQ accordion, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
