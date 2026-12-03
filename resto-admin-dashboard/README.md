# Ember & Oak — Restaurant Admin Dashboard Template

A warm, modern admin dashboard for restaurants and cafés. Built with pure
static HTML, CSS and vanilla JavaScript — no framework, no build step, no
internet connection required.

![Dashboard overview](preview/cover.png)

## What's inside

| Page | What it does |
| --- | --- |
| `index.html` | Overview: 4 stat cards (revenue today, orders, average order value, active tables), 7-day sales chart, recent orders, best sellers |
| `orders.html` | Order management: filter by status (All / New / Preparing / Ready / Served) and a **live kitchen flow** — action buttons move an order New → Preparing → Ready → Served, updating badges, filter counts and the sidebar counter instantly |
| `menu.html` | Menu management: item cards grouped by category (Mains, Drinks, Desserts) with prices, availability badges and add/edit buttons (UI only) |
| `css/style.css` | The whole design system in one file: colour variables, typography, spacing, layout, responsive breakpoints, **dark + light themes** |
| `js/main.js` | Vanilla JS: dark/light toggle (saved in localStorage), mobile sidebar toggle, live clock, canvas sales chart, order filter + status flow, menu category tabs |

## How to use

1. Unzip the template anywhere on your computer.
2. Double-click `index.html` — it opens in your browser. That's it.
3. There is nothing to install and nothing to build. The template works
   offline and can be dropped straight into any static host (or opened from
   a local folder) as-is.

> **Browser note:** opening the files directly (`file://`) works fine.
> Serving them from a local server works too — no configuration needed.

## File structure

```
resto-admin-dashboard/
├── index.html          Overview dashboard
├── orders.html         Order management (live status flow)
├── menu.html           Menu management
├── css/
│   └── style.css       All styles (design system + dark theme)
├── js/
│   └── main.js         All interactivity (vanilla JS)
├── preview/
│   ├── cover.png       Screenshot — overview (light)
│   ├── dark.png        Screenshot — overview (dark mode)
│   ├── orders.png      Screenshot — orders page
│   └── menu.png        Screenshot — menu page
├── README.md
└── LICENSE.txt
```

## Dark mode

Click the moon/sun button in the top bar to switch between light and dark
mode. The choice is saved in `localStorage`, so it sticks when you move
between pages and when you come back later. The theme is applied with CSS
variables (`[data-theme="dark"]` in `css/style.css`), so every page,
component and even the canvas chart follows the same theme. To change the
dark palette, edit the variables inside the `[data-theme="dark"]` block.

## Why this beats Metronic / Vuexy / Velzon

The best-selling admin templates on ThemeForest are powerful — and heavy.
This template makes the opposite trade on purpose:

| | This template ($29) | Metronic ($49) / Vuexy ($39) / Velzon ($25) |
| --- | --- | --- |
| Setup | **Zero build step, zero dependencies** — no Node, Gulp, Webpack, Bootstrap or jQuery. Double-click `index.html` and it works | Require Node + Gulp/Webpack and a build pipeline before you see anything |
| Niche | **Niche-complete for restaurants** — every page is already a restaurant flow (orders, menu, tables, best sellers) | Generic multipurpose admin kits — you assemble the restaurant part yourself from 150+ generic pages |
| Dark mode | **Built in** — one-click toggle, saved, works on every page | Included, but inside a heavy multi-framework kit |
| Weight | **Light** — one CSS file, one JS file, vanilla canvas chart, works fully offline | Bloated by buyers' own admission: hundreds of pages and components you will never use |
| Docs | **Step-by-step README** — 2-minute setup, customisation in 6 steps | Good docs, but written for developers comfortable with build tools |
| Price | **$29** — less than Metronic's $49 | $25–$49 |

**An honest note:** this is *not* a replacement for Metronic if you need an
enterprise kit — Metronic ships 150+ pages, 20+ dashboards and multiple
frameworks. This is a ready-to-use restaurant dashboard, not a giant kit:
three focused pages that already do the restaurant job, with nothing to
install and nothing to assemble.

## Customising

### 1. Change the colours

All colours live in the `:root` block at the top of `css/style.css`.
Change a variable once and it updates everywhere:

```css
:root {
  --cream: #faf5ec;    /* page background */
  --ink: #2b1d12;      /* main text */
  --ember: #c75b2b;    /* primary accent (buttons, active nav) */
  --gold: #d9a441;     /* secondary accent */
  --brown: #4a3223;    /* sidebar */
}
```

### 2. Rename the restaurant

Search for `Ember & Oak` in the three HTML files and replace it with your
restaurant's name. Also update the `<title>` tags and the manager name
(`Maya Rodriguez`) in the sidebar footer.

### 3. Add a menu item

Copy any `<article class="menu-card">` block in `menu.html`, paste it inside
`<div class="menu-grid" id="menuGrid">`, then change the name, description,
price and `data-category` (`mains`, `drinks` or `desserts`). Update the
counts on the category tabs to match.

### 4. Add an order

Copy any `<tr data-status="...">` row in `orders.html` (inside
`<table id="ordersTable">`), change the order number, customer, items and
total, and set `data-status` to one of `new`, `preparing`, `ready` or
`served` so the status filter picks it up. Update the counts on the filter
chips to match.

### 5. Change the chart data

Edit the `labels`, `sales` and `orders` arrays near the top of the chart
section in `js/main.js`. The chart redraws itself from those arrays.

### 6. Change the live clock format

The header clock is set in the `tickClock()` function in `js/main.js`
(`toLocaleDateString("en-US", ...)`). Change the locale string (for
example `"en-GB"`) to match your region.

## Images — placeholders, not photos

All food and dish visuals in this template are **CSS gradients + inline SVG
illustrations** (`.menu-cover`, `.dish-thumb`), deliberately — so the
template ships with zero image files and zero external requests. Replace
any placeholder with a real photo of your dish:

1. Put your photo in the project folder (for example `images/brisket.jpg`).
2. Replace the `.menu-cover` div of that card with an `<img>` tag, or set
   the cover as a CSS background image.
3. Keep the card structure the same and the layout will not break.

## Responsive

The layout adapts down to phone width (~390 px): the sidebar becomes a
slide-in drawer (hamburger button in the top bar), stat cards stack 2-up,
the menu grid becomes a single column, and tables scroll horizontally
instead of breaking the page.

## What this template does NOT do

- **No backend.** Menu edits and add-item buttons are front-end demo UI,
  and the order status flow lives in the page while it is open (it resets
  on reload). Connect your own backend / API to persist changes and make
  them save real data.
- **No user accounts or payments.** It is a dashboard front-end only.
- **No external requests.** No fonts, no CDN, no tracking, no images from
  the internet — it works fully offline.

## Tech notes

- Pure HTML5 + CSS3 + vanilla JavaScript (ES5-compatible, no modules).
- System font stack only — no web fonts are downloaded.
- Sales chart is drawn on a `<canvas>` element from the dummy data in
  `js/main.js`; it scales with device pixel ratio and redraws on resize.

## Support & licence

Licence terms are in `LICENSE.txt`: one purchase covers one end product /
one project. You may modify the template freely for your own project, but
you may not redistribute, resell or share the template files themselves.

This template was created with the assistance of AI. All dummy data
(restaurant name, dishes, prices, customer names) is fictional.
