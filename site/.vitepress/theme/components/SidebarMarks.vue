<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import { useProgress } from '../useProgress'

const route = useRoute()
const progress = useProgress()

const DAY_RE = /\/lessons\/lesson-(\d{2})(?:\.html)?$/

function mark() {
  if (typeof document === 'undefined') return
  document.querySelectorAll<HTMLAnchorElement>('.VPSidebar a.link').forEach((a) => {
    const m = a.pathname.match(DAY_RE)
    if (!m) return
    a.classList.toggle('sa-done', progress.isDone(Number(m[1])))
  })
}

onMounted(() => {
  progress.init()
  nextTick(mark)
})
watch(() => route.path, () => nextTick(mark))
watch(progress.done, () => nextTick(mark))
</script>

<template>
  <span hidden />
</template>
