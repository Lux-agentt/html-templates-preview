# Forge Fitness — Gym Landing Page Template

A complete landing page for a gym or fitness studio: hero with a free-week offer, programs, trainers, an interactive weekly class schedule, membership pricing with a monthly/yearly toggle, a BMI calculator, testimonials, FAQ, and a validated contact form. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto fitness demos

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Gym-ready copy | **Yes — class schedule, trainers, membership tiers, BMI calculator, free-week offer written for a gym** | Generic multipurpose | Generic multipurpose |
| Interactive features | **Yes — day filter, pricing toggle, BMI calculator, FAQ accordion, validated contact form** | Static demo pages | Static demo pages |
| Weight | **~60 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Gym / fitness studio, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is *above* Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete gym page with real copy, a working class schedule and BMI calculator, and every visual included, that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one page and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a single-page structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
fitness-gym-landing-page/
├── index.html          Landing page (all sections)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, FAQ accordion, pricing toggle, schedule filter, BMI calculator, form validation, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── schedule.png    Schedule section screenshot
│   └── pricing.png     Pricing section screenshot
├── README.md
└── LICENSE.txt
```

## Sections

- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, a pure CSS/SVG member-week snapshot, and a stats strip (members, classes, coaches, rating)
- **Programs** — 4 cards: Strength, HIIT, Yoga & Mobility, Boxing, each with duration, level, and group size
- **Trainers** — 4 coach profiles with role, bio, and certifications
- **Class schedule** — 20 classes across 7 days in a table with a working day filter (All / Mon–Sun)
- **Pricing** — 3 membership tiers (Starter $29, Pro $49, Elite $79) with a working monthly/yearly toggle (save 20%)
- **BMI calculator** — height + weight inputs, validated, with a category and a plain-English next step for each band
- **Testimonials** — 3 member cards with star ratings
- **FAQ** — accordion, 6 questions (one open at a time)
- **Contact / location** — address, hours, phone, email, and a validated contact form
- **Final CTA + footer** — full footer with 4 columns

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--charcoal-900: #141210; /* dark sections, footer */
--orange-600: #ea580c;   /* primary accent — buttons, links, highlights */
--orange-50:  #fff7ed;   /* light orange surfaces */
--ink:      #171412;     /* body text */
--muted:    #5f574f;     /* secondary text */
```

Change `--orange-600` (and its hover `#c2410c` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### Gym name & copy

- Search `index.html` for **"Forge Fitness"** and replace it with your gym name (logo appears twice: header and footer).
- All headlines, program text, trainer bios, prices, and testimonials are plain text in `index.html` — edit directly, no templating to learn.
- The fictional gym is "Forge Fitness" in Portland, OR, with the address `214 Ironworks Avenue`, phone `(503) 555-0194`, and email `hello@forgefitness.example`. Replace all three with your real details (search for `forgefitness.example`, `555-0194`, and `Ironworks`).

### Class schedule

- Classes live in the `<tbody id="scheduleBody">` table in `index.html`. Each row carries a `data-day` attribute (`mon`–`sun`) that the filter in `js/main.js` reads.
- To add a class, copy a `<tr>` and change the day, time, class name, coach, level, and spots — the filter picks it up automatically. To remove a day entirely, delete its rows and the matching `.day-btn` in the filter.
- The "spots left" numbers are static text. If you run real bookings, replace them with live data from your booking system.

### Prices & billing toggle

- Prices live in `index.html` as `data-monthly` / `data-yearly` attributes on each `.amount` span, e.g. `<span class="amount" data-monthly="49" data-yearly="39">49</span>`.
- The billing note text uses `data-note-monthly` / `data-note-yearly` on the `.price-note` element.
- The "Save 20%" badge in the toggle is plain text — update it to match your real discount.

### BMI calculator

- The calculator is metric-only (cm and kg) and validates both inputs (height 120–230 cm, weight 30–300 kg) before calculating.
- Bands and advice live in the `bmiBand()` function in `js/main.js` — edit the label and advice text there to match your gym's tone. The formula is standard: `BMI = kg / (m ^ 2)`.
- BMI is a rough screening tool, and the page says so next to the calculator. If you prefer imperial units, add a unit toggle that converts lb/in to kg/cm before the same calculation.

### Contact form

- The form validates name, email format, and a minimum message length in the browser, then shows a success message. **It does not send anything by itself** — there is no backend in this template.
- To receive messages, replace the demo block in the `contactForm` submit handler in `js/main.js` (marked with a comment) with a `fetch()` to your endpoint — Formspree, Netlify Forms, or your own server. The field names are `name`, `email`, `goal`, and `message`.

### Hero visual

The hero snapshot is **pure CSS + inline SVG** (stat cards, training-volume chart, class checklist). It is a placeholder, not a real photo — and unlike Porto/Canvas demo media, **it is included in the download and renders with zero extra files**. Every visual in this template is built the same way: CSS gradients, inline SVG icons, and initial-based avatars. There are no external images to hunt down, no broken demo links, and nothing to re-license.

To use your own photos:

1. Put them in an `images/` folder (about 1200×800 works best for a hero photo).
2. Replace the whole `<div class="mockup">…</div>` block in `index.html` with `<img src="images/gym.jpg" alt="…">`.
3. Add a little styling, e.g. `border-radius: 16px 16px 0 0; box-shadow: var(--shadow-lg);`.

The same applies to trainer avatars — swap the initial circles for headshot images.

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (4→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~60 KB total** for `index.html` + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, FAQ accordion, pricing toggle, schedule filter, BMI calculator, form validation, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
