# Testing, security and quality

## Automated checks
No automated test suite. Checks were run in Chrome with JavaScript on the page (DOM checks, language switching, title and meta checks, scroll width, computed styles) and recorded in `tests.csv` (T-01 to T-22). The 375 px check was run in a 375 px wide frame, because the browser window could not be resized. The same checks were run again on the live site (T-15, T-16).

## Manual user testing
Done (T-14, T-20, T-21). Alibek Anuarbek (another person; name published with his consent) tested the site on a MacBook (M4 Pro) and an iPhone 13 in Chrome, then on an Android phone and in Safari. He switched all three languages, pressed every button and reported no defects. He also reviewed the Kazakh and Russian translations (T-22).

## Code review
Done. See `05_ai_review.md`: 5 findings, 3 accepted, 1 corrected, 1 rejected. Two accepted findings were defects (R-01 untranslated meta description, R-03 anchors hidden under the sticky header) and were fixed in commit `e5e1330`.

## Defects and corrections
| Found | Where | Fix | Commit |
| --- | --- | --- | --- |
| Latin "ken" in a Kazakh heading ("Өтken") | `src/app.js` | Replaced with "Өткен" | `e890dc4` |
| Wrong name ("Даурен") in kk and ru page titles | `src/app.js` | Replaced with the student's name in Cyrillic | `2138620` |
| Kazakh grant wording "оқимын" | `src/app.js` | Replaced with "түстім" (student's correction) | `2138620` |
| Page served by another process on port 8765 | Local environment | Started the site on another free port | — |
| FAIL row for an unmeasured 375 px check | `tests.csv` | Removed; replaced by a real frame check (T-08) | `3a78d63` |
| Meta description always English (R-01) | `src/index.html`, `src/app.js` | Translated for KK, RU and EN | `e5e1330` |
| Sections hidden under sticky header on anchor jump (R-03) | `src/style.css` | `scroll-margin-top` on sections | `e5e1330` |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS.** The live site loads over HTTPS. All external links are HTTPS. No http:// assets (T-15).
- **Input validation.** The site has no input fields, so no validation is needed.
- **Secrets.** No passwords, tokens or keys in the files. The full git history was scanned (`git log -p --all`, 19 commits at the time of review): no matches.
- **Authentication.** None. The site has no login, so there is no access control to test.
- **Graceful failure.** If JavaScript fails, the default English text stays visible, and sections are not hidden (the reveal effect is added only when JavaScript runs).
- **Backup.** The source is in a local git repository and on GitHub: https://github.com/darynabylai3-arch/tsis01-24B031598 (public). Tag `v1.0` is on the GitHub copy.
