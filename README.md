# Mack John Dela Cruz portfolio

Static portfolio for https://engrmjdc.github.io/mackjohn-portfolio/. No build step.

- `index.html`: the main page, built around five release gates
- `playwright.html`: the Playwright case study
- `404.html`: shown by GitHub Pages for any missing address
- `styles.css`, `site.js`: shared styles and the small script
- `scenes.css`, `scenes.js`: the animated scenes, used only by the main page
- `assets/`: portrait, résumé PDF, film, shop screenshots and favicon
- `mockups/`: the approved designs behind the pages (see `DECISIONS.md`)

"Build 2.4" is an example. The 45 of 47 result comes from the saved Playwright report of December 21, 2026. When a new run is saved, update the numbers in `index.html`, `playwright.html` and `AREAS` in `site.js`. The apps marked private have no public links.

After changing a style, script or the résumé, change `?v=` in the HTML files so browsers fetch the new copy.

## Preview locally

Serve the folder with any static server, for example `python -m http.server`, and open it in a browser. `404.html` uses the live site's `/mackjohn-portfolio/` path, so its styles and links only work under that path.
