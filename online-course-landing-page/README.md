# Skillpath — Online Course Landing Page Template

A complete landing page for an online course platform, with a working course catalog (live search + category filter) and a full course detail page (syllabus, mentor, enrollment). Built with plain HTML, CSS, and JavaScript — no build step, no framework, no external dependencies. Open `index.html` and it just works, even offline.

> This template was created with AI assistance. All copy, layout, and visuals are original.

## Zero dependency — no build tools, ever

This is the template's biggest practical advantage. There is **no Bootstrap, no SCSS, no Gulp, no jQuery, no npm install, no build step**. It is plain HTML + one CSS file + one vanilla-JS file. Open `index.html` in any browser and it works — including fully offline, on a laptop with no internet, straight from a USB stick.

Big multipurpose themes (Canvas, Porto) ship hundreds of demos but require Bootstrap 5.3 + SCSS + a build pipeline before you can ship anything, and their demo images/videos are **not** included in the download — you get placeholders that point to assets you don't own. Here, every visual is in the package (see below).

## Why this beats Canvas / Porto education demos

An honest comparison (prices checked 3 Dec 2026):

| | This template | Canvas ($16) | Porto ($14) |
|---|---|---|---|
| Price | **$20** | $16 | $14 |
| Build tools required | **None** — open `index.html` | Bootstrap 5.3 + SCSS + Gulp | Bootstrap 5.3 + SCSS |
| Works offline | **Yes** | No (CDN/build deps) | No (CDN/build deps) |
| Demo visuals included | **Yes — all CSS/SVG** | No (demo media excluded) | No (demo media excluded) |
| Course-ready features | **Yes — live course search + filter, course detail page with syllabus, mentor bios, pricing toggle, enrollment form** | Generic multipurpose | Generic multipurpose |
| Weight | **~70 KB of code, zero plugins** | Heavy (trim plugins to get speed) | Heavy, 800+ files |
| Niche | **Online courses, ready to ship** | 225+ generic demos to sort through | 62 generic demos to sort through |

**On price, honestly:** $20 is above Porto ($14) and Canvas ($16) — this is not the cheapest option, and we don't claim it is. What you pay for is the opposite trade: a niche-ready, complete course platform front page — with a searchable course catalog, a real course detail page with syllabus and mentor, and enrollment forms — that you can open and ship in minutes instead of spending an afternoon stripping a 200-demo multipurpose theme down to one education demo and wiring up a build pipeline.

What buyers praise in Canvas/Porto — easy to customize, responsive, good value — applies here too: one stylesheet with CSS variables for the whole brand, a responsive layout (desktop → tablet → 390px mobile), and a plain structure a beginner can actually read.

## Quick start

1. Unzip the package.
2. Open `index.html` in any browser. That's it — there is nothing to install or build.

To publish it, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## What's inside

```
online-course-landing-page/
├── index.html          Landing page (hero, stats, course catalog, mentors, pricing, FAQ, signup)
├── course.html         Course detail page (syllabus, mentor, enrollment sidebar, related courses)
├── css/
│   └── style.css       The entire design system
├── js/
│   └── main.js         Mobile nav, course search + filter, course data, FAQ accordion,
│                       pricing toggle, form validation, reveal animations
├── preview/
│   ├── cover.png       Hero screenshot (1280×800)
│   ├── courses.png     Course catalog screenshot
│   └── course-detail.png  Course detail page screenshot
├── README.md
└── LICENSE.txt
```

## Sections

### index.html
- **Sticky header** — logo, nav links, CTA, mobile hamburger menu
- **Hero** — headline, subheadline, two CTAs, and a pure CSS/SVG course-player mockup
- **Stats band** — students, courses, average rating, completion rate
- **Course catalog** — 6 courses (title, category, duration, level, lessons, price, rating) with **live search** and **category filter buttons**; a result count updates as you type
- **How it works** — 3 steps
- **Mentors** — 4 instructor profiles with rating, course count, and student count
- **Pricing** — 3 tiers (middle tier highlighted) with a working monthly/yearly toggle
- **Testimonials** — 3 student stories
- **FAQ** — accordion (one open at a time)
- **Signup form** — name + email with client-side validation
- **Final CTA + footer** — full footer with 4 columns

### course.html
- **Course hero** — category, title, rating, student count, mentor
- **What you will learn** — 6 outcomes
- **Syllabus** — 6 modules as an accordion, with lesson counts and hours
- **Mentor bio** — full profile card
- **Enrollment sidebar** — price with strikethrough, what's included, email form with validation
- **Related courses** — 3 cards linking to other courses
- **One detail page, six courses:** every course card links to `course.html?course=<slug>` and the page swaps in that course's title, mentor, price, rating, and learning outcomes from the `COURSE_DATA` object in `js/main.js`. The default (no slug) is the Complete Web Development Bootcamp, which has the full 6-module syllabus written out in the HTML.

## Customization

### Brand colors

Edit the variables at the top of `css/style.css` (`:root`):

```css
--navy-900: #0a1628;   /* dark sections, footer */
--indigo-600: #4f46e5; /* primary accent — buttons, links, highlights */
--indigo-50:  #eef2ff; /* light indigo surfaces */
--ink:      #0f172a;   /* body text */
--muted:    #5b6b82;   /* secondary text */
```

Change `--indigo-600` (and its hover `#4338ca` in `.btn-primary:hover`) and the whole page re-themes. Keep one accent color for a consistent look.

### School name & copy

- Search `index.html` and `course.html` for **"Skillpath"** and replace it with your school name (logo appears twice per page: header and footer).
- All headlines, course text, pricing, and testimonials are plain text in the HTML files — edit directly, no templating to learn.
- The fictional school is "Skillpath — learn skills that get you hired". Replace the tagline, stats, and numbers with your own.

### Courses

- Each course card in `index.html` is one `<article class="course-card">` with `data-category`, `data-title`, and `data-keywords` attributes. The search box matches against the title, keywords, and visible card text; the filter buttons match `data-category`.
- To add a course: copy a card, change its text and `data-*` attributes, and add a matching entry to `COURSE_DATA` in `js/main.js` so its detail page fills in correctly.
- To add a category: add a filter button with `data-filter="your-category"` and use the same value in the card's `data-category`.
- Course cover art is **pure CSS gradients + inline SVG icons** (`.cover-dev`, `.cover-design`, `.cover-data`, `.cover-marketing`, `.cover-business`, `.cover-dev2` in `style.css`). Swap a gradient class or replace the whole `<div class="course-cover">` with an `<img>` of your own cover art.

### Prices & billing toggle

- Prices live in `index.html` as `data-monthly` / `data-yearly` attributes on each `.amount` span, e.g. `<span class="amount" data-monthly="19" data-yearly="15">19</span>`.
- The billing note text uses `data-note-monthly` / `data-note-yearly` on the `.price-note` element.
- The "Save 20%" badge in the toggle is plain text — update it to match your real discount.
- Individual course prices are plain text in each card (`.course-price`) and in `COURSE_DATA` for the detail page.

### Course player mockup

The hero mockup is **pure CSS + inline SVG** (video screen, play button, progress bar, lesson list). It is a placeholder, not a real product screenshot — and unlike Porto/Canvas demo media, **it is included in the download and renders with zero extra files**. Every visual in this template is built the same way: CSS gradients, inline SVG icons, and text stars. There are no external images to hunt down, no broken demo links, and nothing to re-license.

To use your own screenshot:

1. Take a screenshot of your course player (about 920×420 works best).
2. Replace the whole `<div class="mockup">…</div>` block in `index.html` with `<img src="images/player.png" alt="…">`.
3. Add a little styling, e.g. `border-radius: 16px 16px 0 0; box-shadow: var(--shadow-lg);`.

### Forms

The signup form (`#signupForm`) and enrollment form (`#enrollForm`) validate in the browser and show a success message — they do **not** send data anywhere. Connect them to your own backend, email tool, or course platform by adding a `fetch()` call in the submit handler in `js/main.js` (look for the `// Signup form` and `// Enroll form` comments).

### Typography

The template uses a **system font stack** on purpose: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. It looks native on every device and loads instantly with zero external requests. To use a webfont, add a `<link>` in `<head>` and change `--font` in `:root`.

### Layout

- Content width: `--container: 1120px` in `:root`.
- Section rhythm: `.section { padding: 88px 0; }` (64px on mobile).
- Breakpoints: 900px (3→2 columns) and 640px (2→1 column, mobile nav).

## Performance

- **~70 KB total** for `index.html` + `course.html` + `style.css` + `main.js` (before images you add yourself).
- **Zero JavaScript libraries** — no jQuery, no slider plugin, no framework. The only JS is vanilla code for the mobile menu, course search/filter, FAQ accordion, pricing toggle, form validation, smooth scroll, and reveal animation.
- **Zero webfonts, zero CDN, zero external requests** — the page makes no network requests at all, so it loads instantly and works offline.
- Reveal animations respect `prefers-reduced-motion`, and a safety net in `main.js` guarantees content never stays invisible if `IntersectionObserver` fails to fire.

Works in all modern browsers (Chrome, Edge, Firefox, Safari). The reveal animation uses `IntersectionObserver` with a graceful fallback, and respects `prefers-reduced-motion`.

## License

See `LICENSE.txt`. One purchase = one end product/project. You may modify the template freely for your own project. You may not redistribute, resell, or share the template files themselves.
