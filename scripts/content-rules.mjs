// Чистые правила проверки контента. Используются validate-content.mjs и тестами.

export const TOTAL_LESSONS = 7
export const QUIZ_MIN = 4

// Курс публичный: никаких упоминаний работодателя, его продуктов и внутреннего кода.
export const STOP_WORDS = [
  'simpleone',
  'simple-f',
  'itglobal',
  'monolith/simple',
  'gitlab.itglobal',
  'uiform',
  'uilist',
  'dynamicformmodel',
  'globalstate',
  'componentsui',
]

/** @param {string} text */
export function findStopWords(text) {
  const lower = text.toLowerCase()
  return STOP_WORDS.filter((w) => lower.includes(w))
}

/**
 * @param {Record<string, any>} fm
 * @param {string} body
 * @param {string} fileName например lesson-02.md
 * @returns {string[]}
 */
export function validateLesson(fm, body, fileName) {
  const errors = []
  const err = (msg) => errors.push(`${fileName}: ${msg}`)

  const n = Number(fileName.match(/lesson-(\d{2})\.md$/)?.[1])
  if (fm.lesson !== n) err(`lesson=${fm.lesson} не совпадает с именем файла (ожидается ${n})`)
  if (n < 1 || n > TOTAL_LESSONS) err(`номер урока вне 1..${TOTAL_LESSONS}`)
  if (!fm.title || typeof fm.title !== 'string') err('нет title')
  if (!fm.goal || typeof fm.goal !== 'string') err('нет goal')
  if (typeof fm.min !== 'number') err('нет min')

  const quiz = Array.isArray(fm.quiz) ? fm.quiz : []
  if (quiz.length < QUIZ_MIN) err(`квиз: вопросов ${quiz.length}, нужно не меньше ${QUIZ_MIN}`)
  quiz.forEach((it, i) => {
    const opts = Array.isArray(it?.options) ? it.options : []
    if (!it?.q || !it?.why || opts.length < 2) err(`квиз #${i + 1}: нужны q, why и минимум 2 options`)
    if (!Number.isInteger(it?.correct) || it.correct < 0 || it.correct >= opts.length)
      err(`квиз #${i + 1}: correct=${it?.correct} вне диапазона options`)
  })

  for (const tag of ['<LessonHeader />', '<Quiz />', '<DoneButton />'])
    if (!body.includes(tag)) err(`нет ${tag}`)

  const stop = findStopWords(JSON.stringify(fm) + '\n' + body)
  if (stop.length) err(`стоп-слова: ${stop.join(', ')}`)

  return errors
}
