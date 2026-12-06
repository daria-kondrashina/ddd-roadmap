import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { createProgress, safeLocalStorage, TOTAL_LESSONS, type Progress } from './progress'

let store: Progress | null = null
const done: Ref<number[]> = ref([])
const ready = ref(false)

function ensure(): Progress {
  if (!store) {
    store = createProgress(safeLocalStorage())
    done.value = store.list()
    if (typeof window !== 'undefined') ready.value = true
  }
  return store
}

export function useProgress(): {
  done: Ref<number[]>
  ready: Ref<boolean>
  total: number
  count: ComputedRef<number>
  nextUndone: ComputedRef<number | null>
  isDone: (lesson: number) => boolean
  toggle: (lesson: number) => void
  init: () => void
} {
  return {
    done,
    ready,
    total: TOTAL_LESSONS,
    count: computed(() => done.value.length),
    nextUndone: computed(() => {
      for (let d = 1; d <= TOTAL_LESSONS; d++) if (!done.value.includes(d)) return d
      return null
    }),
    isDone: (lesson) => done.value.includes(lesson),
    toggle: (lesson) => {
      const s = ensure()
      s.toggle(lesson)
      done.value = s.list()
    },
    /** Вызывать в onMounted: читает localStorage только на клиенте */
    init: () => {
      ensure()
    },
  }
}

export function lessonPath(lesson: number): string {
  return `/lessons/lesson-${String(lesson).padStart(2, '0')}`
}
