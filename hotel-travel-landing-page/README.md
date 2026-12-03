# Azure Stay — Hotel & Travel Landing Page Template

A complete landing page for a boutique seaside hotel. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto hotel demos

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Hotel-ready copy | **Yes — rooms, booking form, price calculator, FAQ, reviews written for a hotel** | Generic multipurpose | Generic multipurpose |
| Working booking flow | **Yes — search panel, live room filters, live price summary, form validation** | Static demo markup | Static demo markup |
| Weight | **~80 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Hotel & travel, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is slightly *above* Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete hotel page with real copy, a working booking flow, and every visual included, that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
hotel-travel-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, search, room filters, price calculator,
│                       booking validation, FAQ accordion, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── rooms.png       Rooms grid screenshot
│   └── booking.png     Booking form screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero + search panel** — headline, destination / check-in / check-out / guests search that prefills the booking form and scrolls to the rooms
- **Trust strip** — best-rate promise, no resort fees, free cancellation, breakfast included
- **Rooms** — 6 rooms (name, price/night, rating, capacity, size, perks) with **live filters by type and max price**, plus a live "N of 6 rooms shown" count
- **Featured suite** — full detail of one room (Ocean View Suite) with a checklist of what's inside
- **Gallery** — 6 pure CSS/SVG tiles: pool, room, sunset terrace, restaurant, spa, beach
- **Amenities** — 6 cards with inline SVG icons
- **Testimonials** — 3 guest reviews with star ratings
- **Booking form** — name, email, room, dates, guests, special requests, with **validation** (dates in the future, check-out after check-in, guests within room capacity) and a **live price summary** (nights × rate + 12% tax + $25 service fee) plus a success message with a booking reference
- **FAQ** — accordion (one open at a time)
- **Contact / location** — address, phone, email, hours, and a stylized SVG map
- **Final CTA + footer** — full footer with 4 columns

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--navy-900: #0b2545;   /* dark sections, footer */
--azure-600: #0284c7;  /* primary accent — buttons, links, highlights */
--azure-50:  #f0f9ff;  /* light azure surfaces */
--sand:      #e7c98f;  /* warm accent for the sunset visuals */
--ink:       #0f172a;  /* body text */
--muted:     #5b6b82;  /* secondary text */
```

Change `--azure-600` (and its hover `#0369a1` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### Hotel name & copy

- Search `index.html` for **"Azure Stay"** and replace it with your hotel name (logo appears twice: header and footer).
- All headlines, room text, prices, and reviews are plain text in `index.html` — edit directly, no templating to learn.
- The fictional hotel is "Azure Stay — a 48-room boutique hotel on the Costa Azul waterfront". Replace the name, location, prices, and numbers with your own.

### Rooms & prices

- Each room is one `<article class="room-card">` in `index.html`, with `data-type` (`standard`, `deluxe`, `suite`, `family`), `data-price` (per night, in USD), and `data-capacity` (max guests). The live filters read these attributes — keep them in sync with the visible price and guest count.
- The same room list appears in the booking form as `<option>` elements with matching `data-price` / `data-capacity` attributes. **Update both places** when you add, remove, or reprice a room.
- To add a room: copy a whole `<article class="room-card">…</article>` block, add a matching `<option>` in `#bookRoom`, and pick a gradient class (`ph-1` … `ph-6`) for its photo tile.

### Price calculation

- The booking summary in `js/main.js` uses `TAX_RATE = 0.12` and `SERVICE_FEE = 25`. Change those two constants to match your real tax rate and fee. Set `SERVICE_FEE = 0` if you charge none.
- The summary updates live as the guest changes room, dates, or guest count.

### Search panel

- Destinations in the hero search are plain `<option>` values (`beachfront`, `oldtown`, `marina`, `island`). Rename them to your real locations. The search validates the dates and copies them into the booking form — it does not filter by destination, since all rooms in this template belong to one hotel.

### Booking form

- The form is a **front-end demo**: on valid submit it shows a success message with a generated booking reference (`AZ-XXXXXX`) and no data leaves the browser. To take real bookings, point the form at your booking engine or PMS — the validation and price summary already collect everything a real engine needs (name, email, room, dates, guests, requests).
- Validation rules live in `js/main.js` under "Booking form validation": name ≥ 2 characters, valid email format, check-in not in the past, check-out after check-in, guests within the selected room's capacity.

### Visuals

The hero seascape, the featured-suite illustration, the gallery tiles, the map, and every icon are **pure CSS + inline SVG**. They are placeholders, not real photos — and unlike Porto/Canvas demo media, **they are included in the download and render with zero extra files**. Every visual in this template is built the same way: CSS gradients, inline SVG, and no external images to hunt down, no broken demo links, and nothing to re-license.

To use your own photos:

1. Take or buy photos of your hotel (about 900×600 works best for room cards, 1200×600 for the hero).
2. Replace a `<div class="room-photo ph-3">…</div>` block with `<img src="images/deluxe-king.jpg" alt="Azure Deluxe King room">` and add `object-fit: cover; width: 100%; height: 180px;` styling for the image.
3. For the hero, replace the `<div class="hero-visual">` SVG with a photo and keep the `.hero-stats` bar underneath.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (3→2 columns) and 640px (2→1 column, mobile nav, stacked search panel).

## Performance

- **~80 KB total** for `index.html` + `style.css` + `main.js` (before photos you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, search, room filters, price calculator, booking validation, FAQ accordion, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
