# Carewell — Clinic Landing Page Template

A clean, trustworthy landing page for a clinic, medical practice, or health center. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original. "Carewell Clinic" is a fictional demo clinic — all names, prices, phone numbers, and addresses are placeholders. Replace them with your real clinic details before publishing.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto medical demos

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Clinic-ready copy | **Yes — services, doctors, hours, booking form, checkup plans, FAQ written for a clinic** | Generic multipurpose | Generic multipurpose |
| Booking form | **Yes — service/doctor picker, validation, demo confirmation with reference number** | No (contact form only) | No (contact form only) |
| Weight | **~70 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Clinic landing, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is slightly *above* Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete clinic page with real copy and every visual included — including a working appointment booking flow with doctor/service matching — that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
clinic-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, service/doctor filters, booking form, FAQ accordion, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── services.png    Services + doctors screenshot
│   └── booking.png     Booking form + checkup plans screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, click-to-call phone number, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, trust stats (years, patients, rating, same-day), and a pure CSS/SVG appointment-card mockup
- **Services** — 6 services (general checkup, dental, pediatric, lab & diagnostics, vaccination, telemedicine) with working category filters and per-service "Book this service" links that pre-fill the form
- **Doctors** — 4 doctor profiles (name, specialty, rating, experience, schedule, languages) with specialty filters; "Book with Dr. …" buttons pre-fill service + doctor in the form
- **Opening hours** — weekly schedule table (Mon–Sat, Sunday closed) plus an urgent-care note
- **Booking form** — name, phone, email, service, doctor, date, time, notes; doctor options update to match the chosen service; date picker blocks past dates; inline validation with a demo confirmation panel and booking reference number
- **Checkup plans** — 3 one-time packages (Essential $49, Comprehensive $99, Family $179, middle tier highlighted); each "Book" button pre-fills the form
- **Testimonials** — 3 patient reviews with star ratings
- **FAQ** — accordion (one open at a time): walk-ins, insurance, first visit, telemedicine, lab results, cancellation
- **Final CTA + contact/location** — stylized CSS/SVG map, address, phone, email, hours
- **Footer** — full footer with 4 columns

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--teal-600: #0d9488;   /* primary accent — buttons, links, highlights */
--teal-700: #0f766e;   /* darker accent for hover states */
--teal-50:  #f0fdfa;   /* light teal surfaces */
--navy-900: #0b2b28;   /* dark sections, footer */
--ink:      #0f172a;   /* body text */
--muted:    #5b6b82;   /* secondary text */
```

Change `--teal-600` (and its hover `--teal-700`) and the whole page re-themes. Keep one accent color for a consistent look.

### Clinic name, doctors & copy

- Search `index.html` for **"Carewell"** and replace it with your clinic name (logo appears twice: header and footer).
- Doctors live in the `#doctors` section: name, specialty, rating, bio, experience, schedule, and languages are plain text — edit directly. The avatar initials (e.g. `AH`) are plain text in a colored circle; swap them for real photos by replacing the `<span class="avatar">` with `<img src="images/dr-hart.jpg" alt="Dr. Amelia Hart">` and adding `border-radius: 50%; width: 58px; height: 58px; object-fit: cover;` to the image.
- All headlines, service text, prices, hours, and testimonials are plain text in `index.html` — edit directly, no templating to learn.
- The fictional clinic details (128 Willow Street, Springfield, IL 62704, (555) 014-2800, hello@carewellclinic.example) are placeholders. Replace every occurrence before publishing.

### Services & filters

- Service cards carry a `data-category` attribute (`general`, `family`, `diagnostics`, `prevention`). The filter buttons use matching `data-filter` values — add a new category by adding a button and tagging cards with it.
- Doctor cards carry `data-specialty` (`general`, `dental`, `pediatric`, `internal`) the same way.
- The "Book this service" link on each service card uses `data-service="…"`, and each "Book with Dr. …" button uses `data-doctor="…"` + `data-service="…"`. Keep these values identical to the `<option>` values in the booking form's service and doctor selects, or the pre-fill will not match.

### Booking form — connecting a real backend

The form is a **demo**: on submit it validates everything in the browser and shows a confirmation panel with a booking reference (e.g. `CW-AB12CD`). No data leaves the page. To make it real, point it at your own backend:

1. In `js/main.js`, find the `form.addEventListener('submit', …)` handler.
2. After `if (!validate()) { … }` passes, send the fields with `fetch('/api/appointments', { method: 'POST', … })` (or point the form at Formspree, Netlify Forms, or your clinic software's intake endpoint).
3. Keep the confirmation panel — show it only after the server answers OK, and replace the generated reference with the one your server returns.

Doctor availability in the form is static: each doctor `<option>` carries a `data-services` list, and `syncDoctors()` in `main.js` hides doctors who do not offer the chosen service. Real availability (per-doctor calendars, slot blocking) needs a backend — the form's date/time fields are plain inputs you can wire to it.

### Prices

- Checkup plan prices live in `index.html` as plain text in each `.price-card` (`.amount` span). Service "from" prices live in each service card's `.service-meta` and in the booking form's service `<option>` labels — update all three places so they agree.

### Hero mockup & map

The hero appointment card and the contact map are **pure CSS + inline SVG**. They are placeholders, not real photos — and unlike Porto/Canvas demo media, **they are included in the download and render with zero extra files**. Every visual in this template is built the same way: CSS gradients, inline SVG icons, and text avatars. There are no external images to hunt down, no broken demo links, and nothing to re-license.

To use your own photos:

1. Take a photo of your clinic (about 920×420 works best for the hero).
2. Replace the whole `<div class="mockup">…</div>` block in `index.html` with `<img src="images/clinic.jpg" alt="…">`.
3. Add a little styling, e.g. `border-radius: 16px 16px 0 0; box-shadow: var(--shadow-lg);`.
4. For the map, replace the `<div class="map-mock">` SVG with a Google Maps embed or a screenshot of your real location.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (3→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~70 KB total** for `index.html` + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, service/doctor filters, booking form validation and confirmation, FAQ accordion, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
