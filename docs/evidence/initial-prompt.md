# Initial prompt and first usable output

## Initial prompt (exact)
The student's request that started the site build, after the content decisions were made in the chat (see `ai/exchange-02.md`, `ai/exchange-03.md`):

```
да делай
```

Context given to the assistant before this prompt (also in the chat): the course requirements (lesson slides and submission guide), the student's own content (education, subjects, interests, plans, contacts) and the privacy decisions (ENT as "130+", no teacher names, no email).

## First usable output
Commit `e890dc4` (tag-free): `src/index.html`, `src/app.js`, `src/style.css`. Copies are in `docs/evidence/first-output/`.

Verify with: `git show e890dc4:src/index.html`.

## Tool and model
Claude Code (CLI), model claude-haiku-5-5, 2026-11-30.
