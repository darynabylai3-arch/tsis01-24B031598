# Testing, security and quality

## Automated checks
No automated test suite. Checks were run in Chrome using JavaScript on the page (DOM checks, language switching, scroll width) and recorded in `tests.csv` as T-01 to T-13. A 375 px frame check was used because the browser window could not be resized.

## Manual user testing
Done (T-14). Alibek Anuarbek (another person; name published with his consent) opened the site on a phone and on a PC and reported no defects. The tester's report did not list the languages, steps or devices in detail; if more detail is needed for the report, repeat the check with a short list of steps.

## Defects and corrections
| Found | Where | Fix | Commit |
| --- | --- | --- | --- |
| Latin "ken" in a Kazakh heading ("Өтken") | `src/app.js` | Replaced with "Өткен" | `e890dc4` |
| Wrong name ("Даурен") in kk and ru page titles | `src/app.js` | Replaced with the student's name in Cyrillic | `2138620` |
| Kazakh grant wording "оқимын" | `src/app.js` | Replaced with "түстім" (student's correction) | `2138620` |
| Page served by another process on port 8765 | Local environment | Started the site on another free port, 8011 | — |
| FAIL row for an unmeasured 375 px check | `tests.csv` | Removed; replaced by a real iframe check (T-08) | `3a78d63` |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS.** All external links are HTTPS (Telegram, LinkedIn). The deployed site must be checked over HTTPS after upload (pending deployment).
- **Input validation.** The site has no input fields, so no validation is needed.
- **Secrets.** No passwords, tokens or keys in the repository. Checked with a manual review of the files in `src/` and `docs/`. History review still to be done before the tag.
- **Authentication.** None. The site has no login, so there is no access control to test.
- **Graceful failure.** If JavaScript fails, the default English text stays visible.
- **Backup.** The source is in a local git repository. The GitHub copy will be the backup once pushed.
