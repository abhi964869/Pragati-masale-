# Pragati Masale website

A fast static site: plain HTML pages with one shared stylesheet, one shared script, self-hosted fonts and WebP images. There's no build step and no server code.

## Structure
```
index.html, products.html, quality.html, factory.html, wholesale.html, feedback.html
product-coriander.html, product-chilli.html, product-turmeric.html
css/site.css      all styles + font definitions (shared, cached after the first page)
js/site.js        motion, forms, helper (shared, cached)
js/boot.js        tiny first-run script (artifact-frame check, open pages at the top)
404.html          branded 'page not found' page (Netlify/Cloudflare use it automatically)
robots.txt        lets search engines index the site
fonts/            Figtree, Eczar, Kalam, Noto Sans Devanagari (woff2; the browser only downloads the ones a page needs)
img/              logo + pack fronts + factory map (WebP)
favicon.png, favicon.ico, apple-touch-icon.png
_headers          security headers + cache rules for Netlify / Cloudflare Pages
.nojekyll         tells GitHub Pages to serve files as-is
```
Keep the folders together. Pages link to them by relative path.

## Deploy (all free)
- **Netlify:** open app.netlify.com/drop and drag this whole `website` folder onto the page.
- **Cloudflare Pages:** create a project, choose "Direct Upload" and upload this folder. Its servers in India make it the fastest option for Indian visitors.
- **GitHub Pages (set up):** push the whole project (the folder that holds `website/` and `.github/`) to a GitHub repo on the `main` branch. Then open Settings > Pages and set Source to **GitHub Actions**. Every push that changes `website/` publishes the site automatically, at `https://<user>.github.io/<repo>/` or at your own domain. On the way out the workflow (`.github/workflows/deploy-pages.yml`):
  - minifies `css/site.css`, `js/site.js` and `js/boot.js`
  - fixes the links in `404.html` so they work under `/<repo>/`
  - builds `sitemap.xml` and adds it to `robots.txt`
  - leaves out `README.md` and `_headers`

  `website/.nojekyll` turns off GitHub's Jekyll processing, so files are served exactly as they are. For a custom domain, enter it under Settings > Pages > Custom domain.

Then connect your domain (for example pragatimasale.in) in the host's domain settings.

## Editing
- When you change `css/site.css`, `js/site.js` or `js/boot.js`, change the `?v=` value in every page (see "Caching rule" below).
- WhatsApp number for the forms: `var WA` and `var PHONE` inside `js/site.js`.
- Fonts and images are cached by browsers. If you replace an image, give the new file a new name.

## Notes
- **Factory map (footer):** an interactive Google Maps window (drag and zoom), with no API key needed. It only shows on the real website; inside the Claude artifact the address card shows instead. It currently finds the factory by name ("Pragati Masale, Bhadila Doyam, Deoria"). To pin the exact spot, right-click the factory in Google Maps, copy the coordinates, then in VS Code press Ctrl+Shift+H and replace
  `q=Pragati+Masale,+Bhadila+Doyam,+Deoria,+Uttar+Pradesh` with `q=26.xxxxx,83.xxxxx` (your numbers) in all files. Starting zoom is `z=15`. Add `&t=k` after it for satellite view. The map only loads when a visitor scrolls to the footer.
- The wholesale and feedback forms open WhatsApp with the message filled in, sent to +91 8795117224.
- On a public host, the AI chat helper only offers its preset questions plus the phone number, because typed questions only work inside Claude.

## Security (already set up)
- `_headers` sends a strict Content-Security-Policy (only this site's own scripts can run; only Google Maps may be framed), plus anti-clickjacking, no-sniff, HSTS, referrer and permissions headers. Netlify and Cloudflare Pages apply it automatically. GitHub Pages can't send custom headers, so every page also carries the same Content-Security-Policy and referrer policy as `<meta>` tags. If you change the policy, change it in `_headers` and in the `<meta http-equiv="Content-Security-Policy">` line of every page. (GitHub Pages can't block other sites from framing yours; only `_headers` hosts can.)
- No inline JavaScript anywhere, so the policy can block injected scripts. Keep it that way: put new code in `js/site.js`.
- Form fields have length limits; everything typed is shown as plain text, never as HTML.
- If you later add another outside service (analytics, payments, chat), its domain must be added to the Content-Security-Policy line in `_headers`, or the browser will block it.

## Caching rule
CSS, JS and fonts are cached by browsers for a year. That is safe only because every page links them with `?v=...`. **Whenever you change `css/site.css`, `js/site.js` or `js/boot.js`, change the `?v=` value in all pages** (VS Code: Ctrl+Shift+H, replace `?v=20261207h` with a new value).
