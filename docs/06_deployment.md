# Deployment and launch

## Hosting platforms (all must use HTTPS)
- InfinityFree (free plan, free subdomain): used. HTTPS works in Chrome.
- GitHub: public repository https://github.com/darynabylai3-arch/tsis01-24B031598.

## Public URL
https://darynabylay.site.je/

## Release tag
v1.0 — created on the final commit (see submission/04_Demo.txt and the form). Tag moved once, after the review fixes, so that the tag points to the files on GitHub.

## Launch date
2026-11-30 (first upload and checks on the live site).

## Screenshots
Local screenshots in docs/evidence/screenshots/ (desktop and 375 px, KK, RU, EN). Live-site screenshot: docs/evidence/screenshots/live-desktop-en.png (taken 2026-11-30 from https://darynabylay.site.je/).

## Live site update
After the review fixes the three files in `src/` were uploaded again to htdocs (index.html, style.css, app.js) so that the live site matches the tagged commit.

## Checks on hosted site
- Opened in Chrome over HTTPS at "/" and "/?i=1" (InfinityFree address).
- Title, <html lang>, eight data-section blocks, three language buttons: all correct in KK, RU and EN.
- Stylesheet and script loaded; no http:// assets.
- Page width at 375 px equals viewport (no horizontal scroll).
- Command-line requests (curl) fail with SSL EOF / empty reply: host bot protection, not a site error.

## Hosting limitations
- Free plan; hosting may be down or slow at times.
- Bot protection blocks non-browser clients.
- Custom SSL certificate was issued by the host; renewal is handled by the host.
