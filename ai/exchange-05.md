---
id: 5
date: 2026-11-30
tool: Claude Code (CLI)
model: claude-haiku-5-5
stage: debugging
---

## Prompt summary
Student asked to run the project. The first local server did not show the site.

## Exact prompt
`запустика проэкт`

## Complete response
> NOTE: Summary written from memory of the session, not a verbatim copy. Replace with the exact text from the transcript before submission.

Assistant started `python3 -m http.server` on port 8000 and got HTTP 404. It then checked port 8765 and found an unrelated page ("Простой сайт") on it, because a different process held the port. The assistant did not stop that process, started the site on port 8011 and opened it in Chrome.

## Output used
Local URL http://127.0.0.1:8011/index.html for the student.

## Problems found
- The assistant first tried port 8765 without checking that it was free, and the page it saw was not the site.
- The assistant did not check that port 8000 was free before starting the server, so it got 404.

## Changes made
None to the repository. Only the server command changed.

## Verification sources
- `curl` responses from the local server.
- Process list for port 8765 (`lsof -nP -iTCP:8765 -sTCP:LISTEN`), which showed another user process.
