import { describe, expect, it } from 'vitest'
import { findStopWords, validateLesson } from '../scripts/content-rules.mjs'

const q = (correct = 0) => ({ q: 'Вопрос?', options: ['а', 'б', 'в'], correct, why: 'Потому что.' })
const good = { lesson: 2, title: 'Карта', goal: 'Цель', min: 35, quiz: [q(), q(1), q(2), q()] }
const body = '<LessonHeader />\n\n## Проверьте себя {#quiz}\n\n<Quiz />\n\n<DoneButton />\n'

describe('findStopWords', () => {
  it('находит корпоративные слова без учёта регистра', () => {
    expect(findStopWords('см. SimpleOne и simple-f')).toEqual(['simpleone', 'simple-f'])
  })
  it('чистый текст — пусто', () => {
    expect(findStopWords('Интернет-магазин «Полка», bounded context')).toEqual([])
  })
})

describe('validateLesson', () => {
  it('корректный урок без ошибок', () => {
    expect(validateLesson(good, body, 'lesson-02.md')).toEqual([])
  })
  it('номер урока не совпадает с файлом', () => {
    expect(validateLesson({ ...good, lesson: 3 }, body, 'lesson-02.md')[0]).toMatch(/lesson=3/)
  })
  it('correct вне диапазона options', () => {
    const errs = validateLesson({ ...good, quiz: [q(), q(), q(), q(3)] }, body, 'lesson-02.md')
    expect(errs.join()).toMatch(/correct/)
  })
  it('меньше 4 вопросов квиза', () => {
    expect(validateLesson({ ...good, quiz: [q()] }, body, 'lesson-02.md').join()).toMatch(/квиз/)
  })
  it('нет компонентов в теле', () => {
    expect(validateLesson(good, '## текст', 'lesson-02.md').join()).toMatch(/LessonHeader/)
  })
  it('стоп-слово в frontmatter или теле', () => {
    expect(validateLesson({ ...good, goal: 'как в SimpleOne' }, body, 'lesson-02.md').join()).toMatch(/simpleone/)
  })
})
