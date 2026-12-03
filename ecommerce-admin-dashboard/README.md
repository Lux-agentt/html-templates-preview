# ShopNest — E-commerce Admin Dashboard Template

A complete admin dashboard for a fictional online store. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no Tailwind, no SCSS, no Gulp, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose admin themes ship dozens of demos and thousands of components, but they require a framework and a build pipeline before you can ship anything, and their demo images are **not** included in the download. Here, every visual is in the package (see below).

## Why this beats Metronic / Vuexy / Velzon

An honest comparison (ThemeForest regular-licence prices checked 3 Dec 2026):

| | This template | Metronic ($49) | Vuexy ($39) | Velzon ($25) |
|---|---|---|---|---|
| Price | **$20** | $49 | $39 | $25 |
| Build tools required | **None** — open `index.html` | Tailwind / Bootstrap + build | Vue / Laravel + build | Bootstrap 5 + Gulp / Vite |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) | No (CDN/build deps) |
| E-commerce pages included | **Yes — overview, orders, products, customers, written for a store** | Generic multipurpose demos | Generic multipurpose demos | Generic multipurpose demos |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) | No (demo media excluded) |
| Weight | **~65 KB of code, zero plugins** | Heavy (100+ demos to strip) | Heavy (1000+ components) | Heavy (dozens of layouts) |
| Learning curve | **One stylesheet, one JS file, readable by a beginner** | Framework + docs | Framework + docs | Framework + docs |

**On scope, honestly:** Metronic, Vuexy, and Velzon are far bigger products — 100+ demos, CRM, analytics, chat, email, kanban, and framework versions for React, Vue, Angular, and Laravel. If you need all of that, buy one of them. What you pay $20 for here is the opposite trade: a focused, store-ready admin — revenue, orders, products, customers — with real e-commerce copy and every visual included, that you can open, understand, and ship in minutes instead of spending an afternoon stripping a 100-demo theme down to four pages and wiring up a build pipeline.

What buyers praise in those themes — responsive, dark mode, good value — applies here too: one stylesheet with CSS variables for the whole brand, a dark/light mode toggle that persists, a responsive layout (desktop → tablet → 390px mobile), and four pages a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
ecommerce-admin-dashboard/
├── index.html          Overview: stat cards, sales chart, top products, recent orders
├── orders.html         Order list: status filters, search, fulfilment actions
├── products.html       Product catalog: category tabs, search, stock badges
├── customers.html      Customer list: search, lifetime spend, status
├── css/
│   └── style.css       The entire design system (light + dark themes)
├── js/
│   └── main.js         Theme toggle, sidebar, chart, filters, search, demo toasts
├── preview/
│   ├── cover.png       Overview screenshot (1280×800)
│   ├── orders.png      Orders page screenshot
│   └── products.png    Products page screenshot
├── README.md
└── LICENSE.txt
```

## Pages

- **Overview (`index.html`)** — 4 stat cards (total revenue $109,000, orders 1,262, avg. order value $86.37, new customers 342), a canvas sales chart with a 7/30-day toggle (bars = revenue, line = orders), top 5 products, and the 6 most recent orders.
- **Orders (`orders.html`)** — 12 orders with status filter chips (All, Pending, Processing, Shipped, Delivered, Cancelled, Refunded), live search, and a working fulfilment flow: Pending → Processing → Shipped → Delivered, with Cancel for open orders. Filter counts and the sidebar badge update live.
- **Products (`products.html`)** — 12 products in 4 categories (Audio, Wearables, Home & Living, Accessories) with category tabs, live search, prices, units sold, and stock badges (In stock / Low stock / Out of stock).
- **Customers (`customers.html`)** — 8 customers with live search, location, order count, lifetime spend, and status (Returning / Active / New).

Every page shares the same sidebar and topbar: store switcher, live clock, search, dark/light toggle, and a mobile slide-in menu.

## The numbers are consistent

The demo data is fictional, but it adds up: the 30-day chart data sums to the $109,000 revenue and 1,262 orders on the stat cards, and $109,000 ÷ 1,262 = $86.37, the avg. order value shown. Top-product revenue is units sold × price (all-time). If you replace the data, keep the same habit — buyers notice when a dashboard contradicts itself.

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--teal-700: #0f766e;   /* primary accent — buttons, active nav, chart line */
--teal-600: #0d9488;   /* primary buttons */
--teal-50:  #f0fdfa;   /* light teal surfaces */
--navy-900: #0b1220;   /* sidebar background */
--ink:      #0f172a;   /* body text */
--muted:    #64748b;   /* secondary text */
```

Change `--teal-600` / `--teal-700` and the whole dashboard re-themes. The dark theme lives in the same file under `[data-theme="dark"]` — change the variables there too if you re-brand.

### Store name & copy

- Search the HTML files for **"ShopNest"** and replace it with your store name (it appears in the sidebar brand on every page, plus page titles).
- The fictional store owner is "Alex Rivera" — replace the name and initials in the sidebar footer on each page.
- All stats, orders, products, and customers are plain text in the HTML files — edit directly, no templating to learn.

### Chart data

The sales chart data lives in `js/main.js` (the `sales30` / `orders30` / `labels30` arrays near the top of the chart section). The totals under the chart are computed from those arrays, so they stay correct when you change the numbers. The 7-day view is automatically the last 7 entries. Keep the stat cards in `index.html` in sync with your new totals.

### Orders flow

The fulfilment flow is defined in `js/main.js` as the `FLOW` object:

```js
Pending → Processing → Shipped → Delivered
```

Cancelled and Refunded are terminal states with no actions. To add a step (for example "Out for delivery"), add one entry to `FLOW` and one matching badge class in `css/style.css`.

### Product visuals

Each product card has a gradient tile with an inline SVG icon — no product photos to license or hotlink. To use real photos, replace the `<div class="product-visual">…</div>` block with `<img src="images/your-photo.jpg" alt="…">` and add `object-fit: cover` styling. The tile height is 148px.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in each page's `<head>` and change `--font` in `:root`.

### Layout

- Sidebar width: `--sidebar-w: 248px` in `:root`.
- Content width: `max-width: 1200px` on `.content`.
- Breakpoints: 1100px (4→3 product columns, 4→2 stat cards), 900px (sidebar becomes slide-in), 640px (mobile topbar), 420px (2→1 stat cards on very small phones).

## Performance

- **~65 KB total** for the HTML + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no chart plugin, no framework. The only JS is ~380 lines of vanilla code for the theme toggle, sidebar, clock, canvas chart, filters, search, and demo toasts.
- **Zero webfonts, zero CDN, zero external requests** — the pages make no network requests at all, so they load instantly and work offline.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). Dark mode preference is stored in `localStorage` and applied before first paint by a small inline script in each page's `<head>`, so there is no light-mode flash on load.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
