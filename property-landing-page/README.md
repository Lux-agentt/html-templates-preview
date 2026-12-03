# Haven Estates — Property Landing Page Template

A complete, ready-to-use landing page for a real estate agency or property
broker. Two real pages, working search and filters, and zero dependencies —
open `index.html` in a browser and it just works, even offline.

> **Built with AI assistance.** All code, copy and illustrations in this
> package were created with the help of AI tools and reviewed by a human
> before release.

## What's inside

| File | What it is |
| --- | --- |
| `index.html` | Landing page: sticky navbar, hero with property search, 6-listing grid, featured property, 3 agents, 3 testimonials, FAQ accordion, contact form, full footer |
| `listing.html` | A real second page: property detail with gallery, key facts, amenities, monthly cost estimate, agent contact form, and 3 similar listings |
| `css/style.css` | One stylesheet for both pages — full design system (color variables, typography, spacing) |
| `js/main.js` | Vanilla JavaScript only — no libraries |
| `preview/` | Screenshots of the finished pages |
| `LICENSE.txt` | License terms |

## Quick start — no build step

1. Unzip the package.
2. Double-click `index.html` (or serve the folder with any static host).
3. That's it. There is nothing to install, compile or configure.

Works offline. No internet connection is required at any point.

## What actually works (not a static mockup)

- **Property search** — the hero search panel filters the listing grid live
  by keyword, property type and maximum price.
- **Type filters** — All / House / Apartment / Villa chips filter the grid
  instantly, with an empty-state message when nothing matches.
- **FAQ accordion** — one question open at a time, keyboard-friendly.
- **Contact & agent forms** — name / phone / email validation with inline
  errors and a success message. Forms are demo-only: nothing is sent to a
  server. Point the `submit` handler in `js/main.js` at your own endpoint
  or form service when you go live.
- **Mobile navigation** — hamburger menu under 640 px.
- **Smooth scrolling** — anchor links scroll smoothly to each section.

## Customizing

### Colors
Edit the variables at the top of `css/style.css` (`:root` block):

```css
--color-bg: #faf7f2;        /* warm page background */
--color-ink: #23201c;       /* charcoal text */
--color-gold: #b98a2f;      /* gold accent — buttons, badges, links */
--color-charcoal: #1e1c19;  /* dark sections, navbar buttons */
```

Change those four values and the whole template (both pages) follows.

### Listings
Each listing is one `<article class="card">` in `index.html`. Copy a card,
then edit:

- `data-type="house"` — must be `house`, `apartment` or `villa` (drives the
  filter chips).
- `data-search="..."` — keywords the text search matches against.
- The price inside `.card__price-tag` — the max-price filter reads this
  number, so keep the format `$685,000`.
- Title, address, beds / baths / sqft in `.card__specs`.

The detail page (`listing.html`) is a full example of one listing — duplicate
it and rename it (e.g. `listing-palm-court.html`), then point the card's
links at the new file.

### Agents, testimonials, FAQ
Each is a self-contained card/block — copy, paste, edit the text. Agent
initials and avatar colors are inline styles on the avatar element.

### Property images — read this before launch
**Every property image in this template is a placeholder illustration**
drawn as inline SVG / CSS gradients, and it is included in the download —
nothing is hotlinked. That means the template works offline and looks
complete out of the box, and you are free to keep the illustrations if you
like them.

**Before using the template in production, replace the illustrations with
real photos of your properties.** Swap each inline `<svg>` inside
`.card__media`, `.featured__media` and `.gallery` for an `<img>` tag
pointing at your own photo file. Keep the same aspect ratios (16:10 for
cards, 4:3 for the featured image) and the layout will not change.

## Why this beats Canvas / Porto niche demos

The big multipurpose best sellers (Canvas — $16, 74,185 sales; Porto —
$14, 53,719 sales; figures from public marketplace listings, December
2026) are excellent value for what they are, but their real-estate demos
are single showcase pages inside a huge generic bundle. This template is
a different kind of product:

| | Canvas / Porto real-estate demo | This template |
| --- | --- | --- |
| **Setup** | Bootstrap 5.3 + SCSS + Gulp build tools required | **Zero dependencies — open `index.html`, it works** |
| **Search & filters** | Mostly static showcase | **Working vanilla-JS search, type filter and max-price filter** |
| **Pages** | One demo page inside a 60–225-demo bundle | **Two real pages: landing + full property detail page** |
| **Demo images** | Porto's demo images/videos are *not* included in the download | **All property visuals are included as SVG illustrations** |
| **Size / focus** | Hundreds of files, multipurpose, confusing for beginners | **4 files, one niche, one consistent design system** |
| **Works offline** | No (CDN assets, build step) | **Yes — no fonts, CDNs or external images** |

**Honest note on price:** at $19 this template costs a little more than
Porto ($14) or Canvas ($16). You are not paying for a lower price — you
are paying for a complete, niche product that works the moment you unzip
it, with no build tools to learn and no missing demo images to replace.

## Browser support

Any modern browser (Chrome, Edge, Firefox, Safari, mobile browsers).
No JavaScript framework, no web fonts, no external requests of any kind.

## License

Single-project license — see `LICENSE.txt`. One purchase = one end
product / website. You may modify the template freely for your own
project. You may not resell, redistribute or share the template files.

## Support

This is a static template with no server component. If a section does not
look right, check that you opened the files from the unzipped folder (not
from inside the zip) and that `css/style.css` and `js/main.js` are in
their folders.
