<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useProgress } from '../useProgress'

const progress = useProgress()
onMounted(progress.init)
const percent = computed(() => Math.round((progress.count.value / progress.total) * 100))
</script>

<template>
  <div v-if="progress.ready.value" class="sa-nav-progress" :title="`Пройдено уроков: ${progress.count.value} из ${progress.total}`">
    <span class="sa-nav-progress__num">{{ progress.count.value }} / {{ progress.total }}</span>
    <span class="sa-nav-progress__bar"><i :style="{ width: percent + '%' }" /></span>
  </div>
</template>

<style scoped>
.sa-nav-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 16px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}
.sa-nav-progress__bar {
  display: block;
  width: 120px;
  height: 8px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.25);
  overflow: hidden;
}
.sa-nav-progress__bar i {
  display: block;
  height: 100%;
  background: #fff;
  transition: width 0.3s;
}
@media (max-width: 768px) {
  .sa-nav-progress__bar {
    width: 48px;
  }
  .sa-nav-progress {
    margin-left: 8px;
  }
}
</style>
