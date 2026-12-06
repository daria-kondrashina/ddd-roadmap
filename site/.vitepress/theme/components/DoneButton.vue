<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useData, withBase } from 'vitepress'
import { useProgress, lessonPath } from '../useProgress'

const { frontmatter } = useData()
const progress = useProgress()
onMounted(progress.init)

const lesson = computed<number>(() => Number(frontmatter.value.lesson))
const done = computed(() => progress.isDone(lesson.value))
const nextLink = computed(() => (lesson.value < progress.total ? withBase(lessonPath(lesson.value + 1)) : null))
</script>

<template>
  <div class="sa-done">
    <button
      type="button"
      class="sa-done__btn"
      :class="{ 'is-done': done }"
      :aria-pressed="done"
      @click="progress.toggle(lesson)"
    >
      {{ done ? '✓ Пройден' : '✓ Урок пройден' }}
    </button>
    <a v-if="done && nextLink" class="sa-done__next" :href="nextLink">К уроку {{ lesson + 1 }} →</a>
  </div>
</template>

<style scoped>
.sa-done {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 40px;
}
.sa-done__btn {
  background: var(--sa-brand);
  color: var(--sa-on-brand);
  border-radius: 12px;
  padding: 16px 28px;
  font-weight: 600;
  font-size: 16px;
  transition: background 0.2s;
}
.sa-done__btn:hover {
  background: var(--sa-brand-hover);
}
.sa-done__btn.is-done {
  background: var(--sa-brand-soft);
  color: var(--sa-brand);
}
.sa-done__next {
  font-weight: 600;
  color: var(--sa-brand);
  text-decoration: none;
}
</style>
