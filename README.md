# Interface Development Test

A responsive editorial page with two CMS-style blocks, a Gallery and Cards, built with plain HTML, CSS and JavaScript.

**Live site:** https://tasteology-edgar.netlify.app

## Run it

Requires Node 22.12 or newer. The project is in the `static-version` folder.

```sh
cd static-version
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Use one of these commands instead of opening `index.html` directly. Its asset paths start from the site root, so they need a server.

## How the brief is met

| Requirement | Approach |
| --- | --- |
| No SPA framework or Tailwind | Plain HTML, CSS and JavaScript modules, with nothing to install at runtime |
| Build step | Vite minifies the code and adds content hashes to filenames |
| Gallery Block | Clicking an image opens a larger version in a native `<dialog>` |
| Cards Block | Every link click logs its anchor element to the console, including keyboard and middle-click |
| Responsive to 320px | CSS grid with fluid type and spacing; no sideways scrolling at 320px or 200% zoom |
| Accessibility | Landmarks, logical headings, skip link, visible focus, AA text contrast, reduced-motion support |
| SEO and meta tags | Description, canonical, Open Graph, Twitter card, JSON-LD, `robots.txt` |

## Project structure

Paths in this document are relative to `static-version/`.

| File | Purpose |
| --- | --- |
| `index.html` | Content, metadata and structured data |
| `src/styles.css` | Design tokens, then one section per block (BEM naming) |
| `src/main.js` | Starts the two scripts below |
| `src/lightbox.js` | Gallery Block modal |
| `src/card-links.js` | Cards Block link logging |
| `public/` | Files served as they are: favicon, social image, `robots.txt` |
| `netlify.toml` | Build command, security headers and caching |

## How it would fit a CMS

- The content is in the HTML, as a CMS template would output it. Text and links work without JavaScript; only the modal and the logging need it.
- Comments in `index.html` mark each block and list the fields an editor would fill in.
- Scripts find elements through `data-` attributes, not styling classes, and cope with repeated or missing blocks. A template would need to generate unique ids.
- A card's link is optional. Without one, the template leaves out the `<a>` and the card loses its hover effect, so it doesn't look clickable. Links inside the card text work separately from the card's own link.
- The Cards grid accepts any number of cards. Long headings wrap, and images of any shape are cropped to fit.
- The modal reuses the thumbnail's image and alt text, so editors manage each image once.
- Image styles are limited to these blocks, so they don't affect the rest of a wider site.

## Decisions worth explaining

**Differences from the design**

- **Accent colour.** The design's red (`#cf1430`) has a contrast of about 3.36:1 on the dark background. WCAG AA needs 4.5:1 for text this size, so I used a lighter tint, `#ec5f6f` (5.7:1).
- **Card text.** The design has "RED" in capitals and no full stop after "acid flavours". I matched both to the other cards, as they looked like typos.
- **Fixed heights.** The design's text box heights are not copied into the CSS, because they would clip longer CMS content or enlarged text. At 1440px the layout still matches the design's measurements.

**Technical choices**

- **Vite is the only dependency**, and only for development. The page is small enough that a framework, CSS preprocessor or modal library would add more than it saves.
- **Native `<dialog>`.** The browser provides the focus handling, Escape key and background blocking, which leaves very little custom code to maintain.
- **Card links.** The design doesn't give destinations, so each card links to its own id. Real URLs would come from the CMS. Logging doesn't block navigation.
- **Images.** Each PNG export has a WebP copy with the same name and size. `<picture>` serves the WebP and falls back to the PNG, while `srcset` and `sizes` let the browser choose a suitable size. In local Lighthouse mobile runs this cut the page from 1,524KB to 359KB and raised performance from 79 to 97.
- **Site name.** "Tasteology" is the name of the Zeplin design. It is used in the page title and social tags only, because the design doesn't show it on the page.
- **Font.** Open Sans is self-hosted, which avoids a third-party request.

## Deployment

In Netlify, set the base directory to `static-version`. It then reads `netlify.toml`, runs the build and publishes `dist/`. Canonical and social URLs use the site address Netlify provides, so no domain is hard-coded. For another host, set `VITE_SITE_URL` when building and copy across the headers in `netlify.toml`.

**Console errors on the live site.** Netlify adds a "Powered by Netlify" badge to sites on its free plan. The badge uses inline code, which this site's Content Security Policy blocks, so the browser logs two errors from `about:srcdoc`. They don't come from this project or affect the page. I kept the policy strict rather than allow `'unsafe-inline'` for a badge.
