import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildSidebar } from '../site/.vitepress/sidebar.mts'

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'ddd-sidebar-'))
  mkdirSync(join(dir, 'lessons'))
  mkdirSync(join(dir, 'ref'))
  const lesson = (n: number, title: string) =>
    writeFileSync(join(dir, 'lessons', `lesson-0${n}.md`), `---\nlesson: ${n}\ntitle: "${title}"\n---\n`)
  lesson(2, 'Карта контекстов')
  lesson(1, 'Язык и границы')
  writeFileSync(join(dir, 'ref', 'sources.md'), '# Источники\n')
  writeFileSync(join(dir, 'ref', 'glossary.md'), '# Глоссарий\n')
  return dir
}

type Group = { text: string; items: { text: string; link: string }[] }

describe('buildSidebar', () => {
  it('уроки по порядку номера', () => {
    const sb = buildSidebar(fixture()) as Group[]
    expect(sb[0].text).toBe('Уроки')
    expect(sb[0].items).toEqual([
      { text: '1. Язык и границы', link: '/lessons/lesson-01' },
      { text: '2. Карта контекстов', link: '/lessons/lesson-02' },
    ])
  })

  it('справочник в порядке REF_ORDER, заголовок из H1', () => {
    const sb = buildSidebar(fixture()) as Group[]
    expect(sb[1].items).toEqual([
      { text: 'Глоссарий', link: '/ref/glossary' },
      { text: 'Источники', link: '/ref/sources' },
    ])
  })
})
