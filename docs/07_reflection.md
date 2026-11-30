# Reflection (400-600 words)

Status: draft written before launch. Update after deployment and manual testing.

## From first prompt to launch
The project started with a set of course files and no instruction about the task. The first step was to read the lesson slides and the submission guide, and to find out what the course wanted: a public site, a repository with documentation, and an AI-use record. The second step was to collect the facts only the student could give: student ID, name, group, the education details and the privacy decisions. The student decided to leave out the exact ENT score and teacher names, and to publish only Telegram and LinkedIn as contacts.

The site was then built as one static page with three languages. The first version was generated with an AI assistant. It contained mistakes: a Latin letter in a Kazakh heading, a wrong spelling of the student's name in two titles, and a wrong grant sentence. The student caught several of them. I found the rest during checks. The lesson from this is that AI output needs review in the target language, not only a check that the code runs.

## What I verified
I checked the site in Chrome. Switching between Kazakh, Russian and English changes the page language, the page title and the text. There are no empty translations. All eight required sections are present. Meta charset and viewport are set. There are no insecure external links. In a 375 px wide frame, the page does not scroll sideways and the language buttons are visible. These checks are recorded in `docs/tests.csv`.

I did not check the site on a real phone, and I have not yet had another person test it. Both are required and still to be done.

## Remaining limitations
- The Kazakh and Russian texts were written with AI help and must be reviewed by a native speaker.
- The projects section describes only this website, because the student has no other projects to list yet.
- The layout is simple and has no animations.
- The site has no login, so the protected-content requirement does not apply.
- Hosting is not yet done. InfinityFree may have downtime or upload limits.

## Next improvement
The next step is a manual test with another person, followed by a review of the translations. Writing the requirements before the code made it easier to check each change against a specific acceptance criterion. After that, I would add a real project section, with links only where they are safe to publish, and run the agentic code review that the course requires.
