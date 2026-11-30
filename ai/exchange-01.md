---
id: 1
date: 2026-11-30
tool: Claude Code (CLI)
model: claude-haiku-5-5
stage: planning
---

## Prompt summary
Student gave three local files (course lesson PDF, submission guide PDF, template zip) and no instruction. The assistant had to infer the task.

## Exact prompt
```
/Users/darn/Downloads/Lesson 14 - Software Engineering - TSIS 01.pdf
/Users/darn/Downloads/TSIS #01 Submission Guide.pdf
/Users/darn/Downloads/tsis01-template.zip
```

## Complete response
> NOTE: Summary written from memory of the session, not a verbatim copy. Replace with the exact text from the transcript before submission.

Assistant listed the archive contents, read both PDFs and then replied:

> Я прочитал все три файла. Вот что нужно сделать: TSIS #01 — индивидуальный сайт-визитка, который вы делаете через vibe-coding, на трёх языках (kk, ru, en), с полным инженерным процессом. Оценивают не только сайт, а и доказательства каждого этапа: требования, дизайн, тесты, ревью ИИ и запуск. Сдаются публичный GitHub-репозиторий `tsis01-<StudentID>` и форма Microsoft Forms с SHA коммита `v1.0`. Дедлайн 6 декабря 2026, 23:59 (UTC+5).
>
> Чтобы начать, нужны ваши данные: Student ID, полное имя и группа. Ещё нужно решить, какую vibe-платформу вы используете и какие личные данные публиковать на сайте.

## Output used
The task summary and the list of required inputs. Student data was supplied in exchange-02.

## Problems found
- The assistant could not know the task without the student saying so; the first answer had to ask for ID, name and group.
- Its first reading of the template was incomplete (it had not yet opened every template file).

## Changes made
None to the repository at this point. Input was collected for the next step.

## Verification sources
- `Lesson 14 - Software Engineering - TSIS 01.pdf`, slides 5–51 (assessed tasks, brief, definition of done).
- `TSIS #01 Submission Guide.pdf`, pages 1–4 (deadline, repo structure, file formats, checklist, integrity rules).
- `tsis01-template.zip`, contents listed with `unzip -l`.
