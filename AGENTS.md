# Agent instructions

## Scope

Maintain the static personal website in `src/`. Do not add login, forms, or backend code
unless the requirements are changed first in `docs/requirements.csv`.

## Commands

- Run locally: `cd src && python3 -m http.server 8000`
- No build, no package install. There are no runtime dependencies.

## Conventions

- Plain HTML5, CSS and vanilla JavaScript. UTF-8 files.
- Every main page needs `data-testid="lang-kk"`, `lang-ru`, `lang-en` buttons.
- Switching language sets `<html lang>` to `kk`, `ru` or `en`.
- Content blocks carry `data-section` with one of: intro, education, subjects, activities, projects, plans, contact, privacy.
- All translatable text lives in the `T` dictionary in `src/app.js` and is marked with `data-i18n`.
- Every `<img>` has alt text. No third-party scripts, fonts or images without a line in `LICENSES.md`.
- No personal data beyond what is listed in `docs/02_content_privacy.md` as public.

## Acceptance criteria

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
- Every acceptance criterion in `docs/requirements.csv` is covered by at least one row in `docs/tests.csv`.
- No horizontal scrolling at 375 px width.
- Each language has no empty `data-i18n` text.
