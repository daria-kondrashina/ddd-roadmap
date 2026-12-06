export const STORAGE_KEY = 'ddd-roadmap:done:v1'
export const TOTAL_LESSONS = 7

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export interface Progress {
  has(lesson: number): boolean
  toggle(lesson: number): void
  set(lesson: number, done: boolean): void
  /** Отсортированный список выполненных уроков */
  list(): number[]
  count(): number
  /** Первый невыполненный урок или null, если пройдены все */
  nextUndone(): number | null
}

function isValidLesson(lesson: unknown): lesson is number {
  return typeof lesson === 'number' && Number.isInteger(lesson) && lesson >= 1 && lesson <= TOTAL_LESSONS
}

function read(storage: StorageLike | null): Set<number> {
  if (!storage) return new Set()
  try {
    const parsed: unknown = JSON.parse(storage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? new Set(parsed.filter(isValidLesson)) : new Set()
  } catch {
    return new Set()
  }
}

export function createProgress(storage: StorageLike | null): Progress {
  const done = read(storage)

  const list = () => [...done].sort((a, b) => a - b)

  const save = () => {
    if (!storage) return
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(list()))
    } catch {
      // хранилище недоступно — прогресс живёт в памяти до перезагрузки
    }
  }

  const set = (lesson: number, value: boolean) => {
    if (!isValidLesson(lesson)) return
    if (value) done.add(lesson)
    else done.delete(lesson)
    save()
  }

  return {
    has: (lesson) => done.has(lesson),
    toggle: (lesson) => set(lesson, !done.has(lesson)),
    set,
    list,
    count: () => done.size,
    nextUndone: () => {
      for (let d = 1; d <= TOTAL_LESSONS; d++) if (!done.has(d)) return d
      return null
    },
  }
}

/** localStorage, если он доступен, иначе null */
export function safeLocalStorage(): StorageLike | null {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage
  } catch {
    return null
  }
}
