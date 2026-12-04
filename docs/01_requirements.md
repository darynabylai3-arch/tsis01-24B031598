# Requirements baseline

Status: final for submission. Checkpoint #01 is the save point `checkpoint-01` (see 08_checkpoints.md); no teacher approval is recorded.

## Target audience
Teachers and classmates at KBTU, and recruiters for ML / data science junior roles, who want a short, truthful overview of the author.

## User goals
- Learn who the author is, what they study and what they plan to do.
- Switch between Kazakh, Russian and English without getting lost.
- Find contact links without seeing private data.

## Scope
One static, single-page site (`src/`) with eight sections: intro, education, subjects, activities, projects, plans, contact, privacy. Three languages. Hosted on InfinityFree.

## Constraints
- No paid hosting or domain. Free InfinityFree subdomain only.
- Public repository: no secrets, no private data.
- Individual work; AI assistance must be recorded in `ai/`.
- Deadline 6 December 2026, 23:59 (UTC+5).

## Risks
- Machine translation or unreviewed translation may be wrong (mitigation: author reviews all three languages).
- Over-sharing personal data (mitigation: privacy list in `02_content_privacy.md`).
- Mobile layout breaks (mitigation: 375 px test in `tests.csv`).
- Hosting limits or downtime on InfinityFree (see `06_deployment.md`).

## Exclusions
Login and any protected area, contact form, blog, CMS, analytics, cookies, third-party scripts, photos of other people.

## Backlog and iterations
Iteration 1 (done): FR-01 to FR-05, US-01 to US-04, AC-01 to AC-04, NFR-03, NFR-05, NFR-06.
Iteration 2 (done): US-05, US-06, AC-05, AC-06, NFR-01, NFR-02, NFR-04. Tests in tests.csv.
Changes after the code review: meta description and anchor offset (see 05_ai_review.md). Changes after checkpoints: none yet.

## Requirement set
See `requirements.csv`: 8 FR, 6 NFR, 6 US, 6 AC. Stable IDs.
