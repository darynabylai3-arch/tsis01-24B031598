# Design

Status: final for submission. Checkpoint #02 is the save point `checkpoint-02` (see 08_checkpoints.md); no teacher approval is recorded.


> Note: the teacher allowed the student to choose the architecture and design decisions. The decisions below are the student's own, with trade-offs. Reported by the student; not yet confirmed in writing.

## Sitemap and wireframes
Sitemap: one page with anchors `#intro`, `#education`, `#subjects`, `#activities`, `#projects`, `#plans`, `#contact`, `#privacy`. See `diagrams/sitemap.puml`.
Wireframes: desktop and mobile layouts are described in `diagrams/wireframes.md`. Mobile: single column, language buttons at the top right, sections stacked.

## UML diagrams
- Use case: `diagrams/usecase.puml` (visitor switches language, reads sections, opens contact links).
- Component: `diagrams/components.puml` (`index.html`, `style.css`, `app.js`, dictionary `T`).

## Architecture and page structure
Static site. No server, no database. Three files in `src/`: `index.html` (content and structure), `style.css` (presentation), `app.js` (language switching and translations). Content is kept separate from layout where practical: translatable text is in the dictionary `T`, marked by `data-i18n`.

## Navigation
Header with the brand and three language buttons. Anchor links to each section. Browser back and forward work through the anchors.

## Language switching
- Buttons `data-testid="lang-kk|ru|en"`.
- On click, `app.js` replaces the text of every `data-i18n` element from dictionary `T`, sets `<html lang>` and `document.title`, and updates `aria-pressed` on the buttons.
- Default language is English. Anchored sections use `scroll-margin-top` so the sticky header does not hide them.
- The choice is not stored between visits (no storage used).
- A `?lang=kk|ru|en` URL parameter selects the language on load, so each language has a shareable link.

## Storage
No storage. All content is in the HTML and JavaScript files. No cookies, localStorage or server data.

## Design decisions and trade-offs
1. **Single page with anchors instead of several HTML pages.**
   - Pro: one file for content, simple to deploy, language switch works on the same page.
   - Con: a long page on mobile; less room for separate SEO pages.
   - Decision: single page, because the course asks for a short personal site and the language switch must not lose the visitor.
2. **Translations in JavaScript instead of three HTML files.**
   - Pro: one source for the structure, no duplicated markup, easy to see missing keys.
   - Con: content is not visible without JavaScript, and search engines see only the default language.
   - Decision: JavaScript dictionary, because the course rules and the switch behaviour require one page for all three languages. The default English text is in the HTML, so a visitor without JavaScript still sees content.
3. **Vanilla CSS and system fonts instead of a framework.**
   - Pro: no downloaded assets, no licence questions, smaller page.
   - Con: more manual layout work.
   - Decision: no framework, because the layout is small.

## Reused components
None. No third-party code, fonts, icons or images. See `LICENSES.md`.
