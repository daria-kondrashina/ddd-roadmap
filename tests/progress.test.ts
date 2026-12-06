import { describe, expect, it } from 'vitest'
import { createProgress, STORAGE_KEY, TOTAL_LESSONS, type StorageLike } from '../site/.vitepress/theme/progress'

function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...initial }
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = String(v)
    },
  }
}

const throwingStorage: StorageLike = {
  getItem: () => {
    throw new Error('SecurityError')
  },
  setItem: () => {
    throw new Error('QuotaExceededError')
  },
}

describe('createProgress', () => {
  it('toggle отмечает и снимает отметку урока, сохраняя JSON-массив', () => {
    const s = memoryStorage()
    const p = createProgress(s)
    p.toggle(3)
    expect(p.has(3)).toBe(true)
    expect(JSON.parse(s.data[STORAGE_KEY])).toEqual([3])
    p.toggle(3)
    expect(p.has(3)).toBe(false)
    expect(JSON.parse(s.data[STORAGE_KEY])).toEqual([])
  })

  it('новый экземпляр видит сохранённые уроки', () => {
    const s = memoryStorage()
    createProgress(s).set(5, true)
    expect(createProgress(s).has(5)).toBe(true)
  })

  it('list отсортирован и без дублей, count равен длине', () => {
    const p = createProgress(memoryStorage({ [STORAGE_KEY]: '[4,2,4,1]' }))
    expect(p.list()).toEqual([1, 2, 4])
    expect(p.count()).toBe(3)
  })

  it('nextUndone возвращает первый невыполненный урок', () => {
    expect(createProgress(memoryStorage({ [STORAGE_KEY]: '[1,2,4]' })).nextUndone()).toBe(3)
    expect(createProgress(memoryStorage()).nextUndone()).toBe(1)
    const all = JSON.stringify(Array.from({ length: TOTAL_LESSONS }, (_, i) => i + 1))
    expect(createProgress(memoryStorage({ [STORAGE_KEY]: all })).nextUndone()).toBeNull()
  })

  it('игнорирует уроки вне 1..7 и нецелые', () => {
    const p = createProgress(memoryStorage())
    p.set(0, true)
    p.set(8, true)
    p.set(1.5, true)
    p.toggle(-2)
    expect(p.list()).toEqual([])
  })

  it.each([
    ['not json', []],
    ['{"a":1}', []],
    ['[1,"x",99,2]', [1, 2]],
    ['null', []],
  ])('мусор в хранилище %s даёт %j без исключений', (raw, expected) => {
    const p = createProgress(memoryStorage({ [STORAGE_KEY]: raw }))
    expect(p.list()).toEqual(expected)
  })

  it('работает в памяти без хранилища', () => {
    const p = createProgress(null)
    p.toggle(6)
    expect(p.has(6)).toBe(true)
  })

  it('не падает на бросающем хранилище и работает в памяти', () => {
    const p = createProgress(throwingStorage)
    expect(p.list()).toEqual([])
    expect(() => p.toggle(2)).not.toThrow()
    expect(p.has(2)).toBe(true)
  })
})
