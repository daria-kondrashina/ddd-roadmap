import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import type { DefaultTheme } from 'vitepress'

/** Порядок разделов справочника в сайдбаре */
export const REF_ORDER = ['glossary', 'frontend-map', 'sources']

function h1(content: string): string | null {
  const m = content.match(/^#\s+(.+?)\s*(\{#[^}]+\})?\s*$/m)
  return m ? m[1] : null
}

export function buildSidebar(srcDir: string): DefaultTheme.SidebarItem[] {
  const dir = join(srcDir, 'lessons')
  const lessons = existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => /^lesson-\d{2}\.md$/.test(f))
        .map((f) => matter(readFileSync(join(dir, f), 'utf8')).data as { lesson: number; title: string })
        .sort((a, b) => a.lesson - b.lesson)
    : []

  const groups: DefaultTheme.SidebarItem[] = []
  if (lessons.length)
    groups.push({
      text: 'Уроки',
      collapsed: false,
      items: lessons.map((l) => ({
        text: `${l.lesson}. ${l.title}`,
        link: `/lessons/lesson-${String(l.lesson).padStart(2, '0')}`,
      })),
    })

  const refDir = join(srcDir, 'ref')
  const refItems = REF_ORDER.filter((name) => existsSync(join(refDir, `${name}.md`))).map((name) => ({
    text: h1(readFileSync(join(refDir, `${name}.md`), 'utf8')) ?? name,
    link: `/ref/${name}`,
  }))
  if (refItems.length) groups.push({ text: 'Справочник', collapsed: false, items: refItems })

  return groups
}
