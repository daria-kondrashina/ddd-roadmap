# DDD-курс за неделю — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** VitePress-сайт `ddd-roadmap`: 7 уроков DDD + справочник, дизайн и прогресс как в `sa-roadmap`, деплой на GitHub Pages.

**Architecture:** Копия движка `C:\projects\sa-roadmap` (тема, токены, компоненты прогресса), «день» заменён на «урок» (7 штук). Контент — Markdown в `site/lessons/lesson-NN.md` и `site/ref/*.md`; квиз — Vue-компонент, читает `quiz` из frontmatter. Сборка запускает валидатор контента со стоп-листом.

**Tech Stack:** VitePress 1.6, Vue 3, vitepress-plugin-mermaid, gray-matter, vitest, Node 26, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-06-ddd-roadmap-design.md`

## Global Constraints

- Всего уроков: `TOTAL_LESSONS = 7`; ключ прогресса `ddd-roadmap:done:v1`.
- Токены цвета/шрифта — без изменений из `sa-roadmap/site/.vitepress/theme/custom.css`.
- Стоп-лист (регистр не важен), ни в одном файле `site/`: `simpleone`, `simple-f`, `itglobal`, `monolith/simple`, `gitlab.itglobal`, `UiForm`, `UiList`, `DynamicFormModel`, `globalState`, `componentsUI`.
- Сквозной пример — интернет-магазин «Полка». Язык — русский, термины DDD в оригинале.
- Пути урока: `/lessons/lesson-NN`; справочник: `/ref/glossary`, `/ref/frontend-map`, `/ref/sources`.

## Review Focus

- Утечка корпоративных терминов в контент → валидатор падает на стоп-слове (тест в Task 1).
- Квиз с `correct` вне диапазона `options` → валидатор падает (тест в Task 1).
- Сайт под `BASE=/ddd-roadmap/` → ссылки через `withBase`, проверяется `npm run build` с BASE.
- Пустой/повреждённый localStorage → прогресс 0, без ошибок (тест прогресса из СА, перенесён в Task 1).
- Телефон: таблицы и Mermaid прокручиваются вбок (CSS из СА).

---

### Task 1: Каркас, тема, прогресс, квиз, валидатор, деплой

**Files:** `package.json`, `.gitignore`, `tsconfig.json`, `vitest.config.ts`, `.github/workflows/deploy.yml`, `site/.vitepress/{config.mts,sidebar.mts}`, `site/.vitepress/theme/{index.ts,custom.css,progress.ts,useProgress.ts}`, `theme/components/{DoneButton,NavProgress,HomeProgress,SidebarMarks,LessonHeader,Quiz,SaMermaid}.vue`, `scripts/{content-rules.mjs,validate-content.mjs}`, `site/index.md`, `tests/{progress,content-rules,sidebar}.test.ts`.

**Interfaces — Produces:**
- frontmatter урока: `lesson: number`, `title: string`, `goal: string`, `min: number`, `quiz: {q: string, options: string[], correct: number, why: string}[]`.
- в теле урока: `<LessonHeader />` первым, `<Quiz />` в разделе `## Проверьте себя {#quiz}`, `<DoneButton />` последним.
- `validateLesson(fm, body, fileName): string[]`, `findStopWords(text): string[]` в `scripts/content-rules.mjs`.

- [ ] Тесты: `findStopWords('см. SimpleOne')` → `['simpleone']`; `validateLesson` ловит `correct` ≥ `options.length`, квиз < 4 вопросов, `lesson` ≠ номеру файла; прогресс отбрасывает 8 и 0.
- [ ] Реализация: копия СА с заменой day→lesson, удалить bpmn/plantuml/видео.
- [ ] `npm test` зелёный, `BASE=/ddd-roadmap/ npm run build` собирается с одним уроком-заглушкой.
- [ ] Коммит.

### Task 2–8: Уроки 1–7

Каждый урок — один файл `site/lessons/lesson-0N.md` по программе из спеки, 30–45 минут чтения, ≥ 4 вопроса квиза, 4–8 «вопросов архитектора» в `::: details`, «Что читать дальше» только с реальными ссылками. Уроки 1–5 — переработка `C:\simpleOne\learning\ddd\lessons\000N-*.html` на примере «Полки»; 6–7 новые.

- [ ] Написать; `npm run validate` без ошибок; коммит.

### Task 9: Справочник

`site/ref/glossary.md` (все термины уроков), `site/ref/frontend-map.md` (паттерн DDD → во фронтенде), `site/ref/sources.md`.

- [ ] Написать; `npm run build` без dead links; коммит.

### Task 10: Публикация

- [ ] Локальный просмотр владелицей (`npm run dev`).
- [ ] После создания владелицей пустого репозитория `ddd-roadmap`: `git remote add`, push, включить Pages (Source: GitHub Actions).
