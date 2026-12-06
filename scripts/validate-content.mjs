#!/usr/bin/env node
// Проверяет уроки (frontmatter, квиз, компоненты) и стоп-слова во всём контенте.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import { findStopWords, TOTAL_LESSONS, validateLesson } from './content-rules.mjs'

const SRC = process.argv[2] ?? 'site'
const errors = []

const lessonDir = join(SRC, 'lessons')
const lessonFiles = existsSync(lessonDir) ? readdirSync(lessonDir).filter((f) => /^lesson-\d{2}\.md$/.test(f)).sort() : []
for (const f of lessonFiles) {
  const { data, content } = matter(readFileSync(join(lessonDir, f), 'utf8'))
  errors.push(...validateLesson(data, content, f))
}

const other = [join(SRC, 'index.md'), ...['ref'].flatMap((d) => {
  const dir = join(SRC, d)
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => join(dir, f)) : []
})]
for (const p of other) {
  if (!existsSync(p)) continue
  const stop = findStopWords(readFileSync(p, 'utf8'))
  if (stop.length) errors.push(`${p}: стоп-слова: ${stop.join(', ')}`)
}

if (errors.length) {
  console.error(`Ошибки контента (${errors.length}):`)
  for (const e of errors) console.error('  ✗ ' + e)
  process.exit(1)
}
console.log(`Контент в порядке: уроков ${lessonFiles.length} из ${TOTAL_LESSONS}.`)
