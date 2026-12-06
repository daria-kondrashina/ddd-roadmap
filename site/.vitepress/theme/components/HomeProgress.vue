<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { useProgress, lessonPath } from '../useProgress'

const progress = useProgress()
onMounted(progress.init)
const percent = computed(() => Math.round((progress.count.value / progress.total) * 100))
const next = computed(() => progress.nextUndone.value)
</script>

<template>
  <div class="sa-home-progress">
    <div class="sa-home-progress__row">
      <span class="sa-home-progress__num">{{ progress.count.value }} / {{ progress.total }}</span>
      <span class="sa-home-progress__label">уроков пройдено</span>
    </div>
    <div class="sa-home-progress__bar"><i :style="{ width: percent + '%' }" /></div>
    <a v-if="next !== null" class="sa-home-progress__btn" :href="withBase(lessonPath(next))">
      {{ progress.count.value === 0 ? 'Начать с урока 1' : `Продолжить: урок ${next}` }} →
    </a>
    <p v-else class="sa-home-progress__done">Все уроки пройдены 🎉 Перед разговором повторите тренажёр и справочник.</p>
  </div>
</template>

<style scoped>
.sa-home-progress {
  background: var(--sa-surface);
  border-radius: 16px;
  padding: 24px;
  margin: 24px 0 32px;
}
.sa-home-progress__row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.sa-home-progress__num {
  font-size: 32px;
  font-weight: 600;
}
.sa-home-progress__label {
  color: var(--sa-ink-2);
}
.sa-home-progress__bar {
  height: 10px;
  border-radius: 10px;
  background: var(--sa-line);
  overflow: hidden;
  margin: 12px 0 20px;
}
.sa-home-progress__bar i {
  display: block;
  height: 100%;
  background: var(--sa-brand);
  transition: width 0.3s;
}
.sa-home-progress__btn {
  display: inline-block;
  background: var(--sa-brand);
  color: var(--sa-on-brand) !important;
  text-decoration: none !important;
  border-radius: 12px;
  padding: 14px 24px;
  font-weight: 600;
}
.sa-home-progress__btn:hover {
  background: var(--sa-brand-hover);
}
.sa-home-progress__done {
  margin: 0;
  font-weight: 500;
}
</style>
