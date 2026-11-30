# AI workflow and agentic review

## Context given to the reviewer
- Files: `src/index.html`, `src/app.js`, `src/style.css` (current state before fixes).
- Requirements: `docs/requirements.csv` (FR, NFR, US, AC).
- Rules: `AGENTS.md` (conventions and acceptance criteria), `docs/02_content_privacy.md` (public / private / omitted list), the course rules (website checks: data-testid, data-section, html lang, meta tags, alt text, HTTPS).
- Test results: `docs/tests.csv`.

## Reviewer
Claude Code (CLI), model claude-haiku-5-5. The review was done by reading the files in a separate review pass after the build, not by a separate agent process. Every finding below was verified by reading the code and by a browser check on the local server (commit `e5e1330`).

## Review scope
- Requirements: every AC covered by a test in `tests.csv`.
- Security: no `innerHTML`, no http:// assets, no secrets in files or history (checked with `git log -p --all`: 19 commits, no matches).
- Accessibility: language buttons have `aria-pressed`, visible focus style, heading levels not skipped, alt text not needed (no images).
- Maintainability: all translatable text in one dictionary `T` in `src/app.js`.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | The `<meta name="description">` is always English, so Kazakh and Russian pages have English metadata. | accepted | Task #05 requires page metadata in all three languages. Verified: the description did not change when switching language. | commit `e5e1330`: `src/index.html` (`data-i18n-meta`), `src/app.js` (`description` keys); T-17 |
| R-02 | Translate the contact labels "Telegram" and "LinkedIn" too. | corrected | Telegram and LinkedIn are brand names and stay the same in all languages. I added the `data-i18n` hook so the label can be translated later if needed, but kept the names unchanged, instead of translating them into Kazakh or Russian. | commit `e5e1330`: `src/index.html` (`contact.telegram`, `contact.linkedin`); T-18 |
| R-03 | Sections jumped to by an anchor are hidden under the sticky header. | accepted | Verified: the header is sticky and covers about 80 px. Added `scroll-margin-top` to `[data-section]`. | commit `e5e1330`: `src/style.css`; T-19 |
| R-04 | Add a contact form so visitors can write to the author. | rejected | Forms are excluded by the requirements (`docs/01_requirements.md`, Exclusions) and by AGENTS.md. A form would also need a server or a third-party service, which adds personal data flow. | `docs/01_requirements.md` (Exclusions), `AGENTS.md` (Scope) |
| R-05 | Switch from `textContent` to `innerHTML` for translations, to allow formatting. | accepted (no change) | Current code uses `textContent`, which blocks script injection. Kept as is. Verified by reading `src/app.js`. | `src/app.js` (`setLang`) |

## Summary
- Accepted: R-01, R-03, R-05 (no change needed).
- Corrected: R-02.
- Rejected: R-04.

## Notes
- Findings R-01 and R-03 were defects; they were fixed in commit `e5e1330`. The live site must be updated with the new `src/` files for the deployed version to match.
