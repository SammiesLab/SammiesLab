TABLET STUDIO 5.1 — SAMMIE’S LAB
Installable web app for iPad, iPhone and desktop

DEPLOY
1. Extract the ZIP. Upload the entire tablet-studio-pwa folder to your HTTPS web host, for example at /tablet-studio/.
2. Keep index.html, gallery.js, manifest.webmanifest, sw.js and all four PNG icons together. Do not put sw.js at the site root. The app uses relative paths and does not need a backend, database, CDN or build step.
3. Serve .webmanifest as application/manifest+json (application/json also works on many hosts), sw.js as JavaScript, and the PNG files as image/png. Do not rewrite these files to a generic SPA page. Ensure the directory serves index.html, or link directly to index.html.
4. Open https://sammieslab.com/tablet-studio/ (example, not yet deployed).

INSTALL ON IPAD
Open the hosted app in Safari. Share > Add to Home Screen (look under View More if needed). Enable Open as Web App, then Add. Launch the new icon while connected. On the gallery page, wait until Offline cache ready. Test in airplane mode by closing and reopening the app.

DATA & GALLERY
The gallery opens first. Create a pattern or import an older JSON draft, tap its thumbnail to edit, and return using Gallery. Each pattern retains its own weaving progress. Folders are one level deep; deleting a folder moves its patterns to Unfiled. Duplicate starts at pick 1. Import library merges copies, including progress, rather than replacing existing patterns (re-importing a backup can make duplicates).

Patterns and folders are saved in IndexedDB; if unavailable, the app tries localStorage. If neither works or a write fails, the app shows a warning. Browser storage is not a user-visible Files folder, is device/origin-specific, and may be cleared. Use Back up library or individual JSON exports regularly. Native sharing appears when supported. Avoid editing in multiple windows at once: this version uses a single library snapshot, not cross-tab synchronization.

If upgrading from v2–v4 on the same origin/storage context, the old active draft is imported once when initializing an empty gallery database. Before upgrading, save JSON anyway. A newly installed Home Screen app may not share Safari's storage. Import the JSON manually if needed. No accounts or backend; no pattern data sent to a server.

The optional screen wake lock is available only on supporting browsers and may be revoked by the OS. It is released when leaving weaving mode or hiding the app.

UPDATES
Upload all changed assets together; bump VERSION in sw.js for each release, preferably publishing sw.js last. The worker caches the app shell at installation and activates only after the files have been fetched. Close and reopen or reload the app online after deployment. Cache keys are scoped to this folder. Avoid using another app's service worker in the same folder.

LOCAL TESTING
From the extracted folder's parent, run python -m http.server 8000 and open http://localhost:8000/tablet-studio-pwa/ on that computer. Localhost is suitable for service worker testing; opening the HTML directly or using plain HTTP on a LAN IP is not sufficient for offline PWA installation. Use HTTPS hosting for iPad.

VALIDATION
The existing schematic tablet weaving convention is retained; check against a small woven sample. Real iPad installation, offline relaunch, file sharing, printing, and wake lock need device testing. Chromium UI checks used injected HTML with simulated localStorage: creation, renaming, folder moves, duplication, searching, weaving progress, JSON backup and merge import passed. Actual IndexedDB persistence, service worker installation and offline navigation could not be verified because the test environment blocked local HTTP and file navigation.

PRINTING (5.1)
Print generates a separate portrait pattern sheet with the turn chart above the threading chart, independent of editor zoom and weaving progress. It preserves the selected reading order, turn shading, colours, starting hole and S/Z directions. Larger drafts are tiled into numbered pages (up to 26 tablets and 24 picks per sheet); pages repeat the relevant threading columns. Use portrait Letter or A4, normal scale, and disable browser headers/footers if offered. The SVG charts include explicit fills; no CSS background printing setting is needed in Chromium. The chart shows the first repeat even when weaving a later repeat.

5.1 print validation: Chromium generated one Letter page for the 11-tablet, 20-pick sample and 28 A4 pages for an 80-tablet, 160-pick stress test. Print backgrounds disabled; SVG shading retained. Printing did not mutate the draft or weaving progress. iPad print/AirPrint still needs device testing.
