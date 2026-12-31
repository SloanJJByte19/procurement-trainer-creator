# Procurement trainer

An interactive course for entry-level aerospace procurement and supply chain work. Plain HTML, CSS and JavaScript: nothing to install or build.

**Open it:** double-click `index.html`, or run `python3 -m http.server` in this folder and visit http://localhost:8000. YouTube extras play inside the page only when it is served from a website; otherwise they open on YouTube.

**Publish free:** put this folder in a GitHub repository, then Settings > Pages > Deploy from a branch > main > / (root).

**Progress** is stored in the browser. Use the code on the dashboard to move it to another device.

**Add a lesson:** add an entry to a file in `js/data/` following `m2.js`, and list the file in `index.html`.

**Test:** `node tests/test.js` (needs Playwright).

Fictional suppliers and data throughout. Regulation text was checked on acquisition.gov against FAC 2026-01 (effective March 13, 2026). A FAR rewrite is under way, so section numbers may move.
