# Checkpoints (save points)

Each checkpoint is a save point in the repository: a git tag on the commit where the stage is complete. These are the student's own save points. They are not supervision meetings, and no teacher approval is claimed here.

## Checkpoint 01 — Requirements
- Tag: `checkpoint-01` on commit `e0c499b`
- Done: requirements baseline in `docs/requirements.csv` (8 FR, 6 NFR, 6 US, 6 AC, iterations 1–2); first executed tests (T-01 to T-06 in `tests.csv`).
- Changes at this point: none yet (first baseline).

## Checkpoint 02 — Design
- Tag: `checkpoint-02` on commit `0a026bb`
- Done: `docs/01_requirements.md` (audience, scope, risks, exclusions, backlog); `docs/02_content_privacy.md` (inventory, public/private/omitted list, risks); `docs/03_design.md` (architecture, three design decisions with trade-offs); diagrams: sitemap, use case, components, wireframes (desktop and mobile).
- Changes at this point: none.

## Checkpoint 03 — Prototype
- Tag: `checkpoint-03` on commit `e890dc4`
- Done: first working site in `src/` (single page, KK, RU, EN, eight `data-section` blocks, `data-testid` language buttons, `<html lang>` switching).
- Changes at this point: the first version had a Latin typo and a wrong name in the Kazakh/Russian titles; fixed in later commits (`2138620`).

## Checkpoint 04 — Quality
- Tag: `checkpoint-04` on commit `e5e1330`
- Done: tests T-01 to T-16 executed (language, sections, links, responsive at 375 px, headings, deployed site); manual test by another person (T-14); agentic review record in `docs/05_ai_review.md` (5 findings: 3 accepted, 1 corrected, 1 rejected).
- Changes at this point: review defects fixed — meta description translated; sections no longer hidden under the sticky header.

## Checkpoint 05 — Launch
- Tag: `checkpoint-05` on commit `a0ebdbd`; release tag `v1.0` on the same commit.
- Done: site published at https://darynabylay.site.je/ over HTTPS; repository public at https://github.com/darynabylai3-arch/tsis01-24B031598; deployed-site checks T-15 and T-16; reflection in `docs/07_reflection.md`; `submission.json` and `submission/` files.
- Changes at this point: after the review, the three `src/` files must be uploaded again to the host so the live site matches `v1.0`.
