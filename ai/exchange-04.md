---
id: 4
date: 2026-11-30
tool: Claude Code (CLI)
model: claude-haiku-5-5
stage: testing
---

## Prompt summary
Student asked the assistant to run the site and test it: language switching, sections, meta tags, HTTPS links, and a 375 px mobile layout.

## Exact prompt
```
сделай
```

## Complete response
Verbatim assistant text blocks from the session transcript (tool calls and tool outputs omitted; no text was edited).

Окно не уменьшилось: `innerWidth` остался 855, так что это не 375px. Проверю иначе: загружу сайт во фрейме шириной ровно 375px на той же странице и измерю его.

Во фрейме 375px горизонтального скролла нет: ширина документа 360px при окне 375px, все три кнопки языка видны. Чтобы довести тесты до 12, выполню ещё две реальные проверки на странице.

Сделал оба пункта: проверил адаптивность на 375px и довёл тесты до 13. Всё закоммичено локально, ничего не запушено.

**Адаптивность (375px).** Браузерное окно не уменьшилось до 375px, поэтому я загрузил сайт во фрейм шириной ровно 375px. Горизонтального скролла нет: ширина документа 360px. Все три кнопки языка видны. Это не проверка на реальном телефоне, и в тесте я так и написал.

**Тесты: 13 штук, все выполнены сейчас.**
- T-01–T-02: переключение KK и RU меняет `<html lang>`.
- T-03: все восемь секций `data-section` на месте.
- T-04: ссылки на контакты используют HTTPS.
- T-05: приватность описана на всех трёх языках.
- T-06: заголовок страницы переводится.
- T-07: meta charset и viewport.
- T-08: нет горизонтального скролла при 375px.
- T-09: внешние ресурсы только локальные и HTTPS.
- T-10: картинок без alt нет (картинок на сайте пока нет).
- T-11: кнопки языка видны при 375px.
- T-12: пустых переводов нет.
- T-13: один h1, пропусков уровней заголовков нет.

Все требования AC-01…AC-06 покрыты тестами.

**Что ещё не сделано:**
- **Ручной тест с другим человеком.** Его нужно провести вам, это требование задания.
- **Скриншоты в `docs/evidence/`.** Сейчас доказательства только в виде таблиц. Для сдачи лучше сохранить снимки экрана.
- **Документы `docs/01`–`08`, `ai/` и `submission/`** остались пустыми шаблонами. Файлы `ai/` и `docs/05` нужно заполнять только реальными диалогами, а не восстанавливать задним числом.
- **Переводы.** KK и RU писал я, их должен проверить вы.
- **Публикация.** GitHub-репозиторий, InfinityFree, тег `v1.0`, форма.

Сделать дальше можно либо заполнить `docs/01`–`08` по уже сделанной работе, либо сначала проверить тексты и провести тест с человеком. Какой вариант выберете?

## Output used
Test rows T-01 to T-13 in `docs/tests.csv`.

## Problems found
- The browser window did not resize to 375 px (`innerWidth` stayed 855). The assistant then used an iframe instead and said so in the test row.
- Earlier, the assistant had recorded a FAIL row for an unmeasured 375 px check. It was removed because a result must reflect a run.

## Changes made
- `docs/tests.csv` rebuilt with 13 rows.
- Commit `3a78d63`.

## Verification sources
- Live checks in Chrome on the local server (not saved as screenshots).
- `docs/requirements.csv` acceptance criteria AC-01 to AC-06.
