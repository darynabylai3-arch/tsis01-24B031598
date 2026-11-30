# Reflection

## From first prompt to launch
The project started with three course files and no instruction about the task. I read the lesson slides and the submission guide to find out what was expected: a public site, a repository with documentation, a record of AI use, and a launch on InfinityFree. Then I gave the assistant the facts that only I could supply: student ID, name, group, education details and my privacy decisions. I chose not to publish my exact ENT score or the names of my teachers, and to give Telegram and LinkedIn as contacts, with no email address.

The first version was a single static page in three languages. It was generated with an AI assistant and had mistakes: a Latin letter in a Kazakh heading, a wrong spelling of my name in two titles, and a wrong grant sentence in Kazakh. I found some of them during checks and others when I read the texts myself. The lesson is that AI output must be read in the target language, not only checked for running code.

I later changed the style three times, from a flat layout to a glass look, and added a short reveal effect. I kept the effect optional: it is turned off for people who choose reduced motion, and the content stays visible if scripts fail.

## What I verified
I checked the site in Chrome. Switching between Kazakh, Russian and English changes the page language, the page title, the meta description and the text. There are no empty translations. All eight required sections are present, and the meta charset and viewport are set. There are no insecure links. At 375 px the page does not scroll sideways and the language buttons are visible.

A friend, Alibek Anuarbek, tested the site on a MacBook M4 Pro and an iPhone 13 in Chrome. He switched all three languages, pressed every button and reported no defects. I also reviewed the code myself. The review found two real defects: the meta description was not translated, and sections were hidden under the sticky header when opened by a link. Both are fixed. All checks are recorded in `docs/tests.csv` (19 tests).

## Remaining limitations
- I did not test the layout on a physical Android phone or on Safari.
- The Kazakh and Russian texts were checked only by me. They should be reviewed by a native speaker.
- The projects section describes only this website, because I have no other projects to list yet.
- The site has no login, forms or analytics. Nothing is collected from visitors.
- The free hosting may be slow or unavailable at times, and it blocks requests that are not from a browser, so command-line checks fail.

## Next improvement
The next step is a native-speaker review of the Kazakh and Russian texts, followed by a check on an Android phone. After that I would add a real projects section with links only where they are safe to publish, and I would keep the privacy section up to date as the site changes.
