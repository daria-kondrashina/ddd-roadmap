<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { TOTAL_LESSONS } from '../progress'

const { frontmatter } = useData()
const fm = computed(() => frontmatter.value)
</script>

<template>
  <header class="sa-lesson">
    <div class="sa-lesson__chips">
      <span class="sa-chip">Урок {{ fm.lesson }} из {{ TOTAL_LESSONS }}</span>
      <span class="sa-chip">~{{ fm.min }} мин</span>
      <a class="sa-chip sa-chip--link" href="#quiz">❓ Квиз</a>
    </div>
    <h1 class="sa-lesson__title">{{ fm.title }}</h1>
    <p class="sa-lesson__goal">{{ fm.goal }}</p>
  </header>
</template>

<style scoped>
.sa-lesson__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.sa-chip {
  display: inline-block;
  background: var(--sa-brand-soft);
  color: var(--sa-brand);
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 600;
}
.vp-doc .sa-chip--link {
  text-decoration: none;
}
.vp-doc .sa-lesson__title {
  font-size: 44px;
  line-height: 1.1;
  font-weight: 600;
  margin: 14px 0 12px;
}
.vp-doc .sa-lesson__goal {
  font-size: 19px;
  font-weight: 300;
  line-height: 1.5;
  margin: 0 0 28px;
}
@media (max-width: 768px) {
  .vp-doc .sa-lesson__title {
    font-size: 32px;
  }
  .vp-doc .sa-lesson__goal {
    font-size: 17px;
  }
}
</style>
