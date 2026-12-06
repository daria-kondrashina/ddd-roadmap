<script setup lang="ts">
// Замена компонента vitepress-plugin-mermaid: всегда светлая фирменная тема на белой карточке,
// чтобы диаграммы одинаково читались в светлом и тёмном режиме сайта.
import { onMounted, ref } from 'vue'

const props = defineProps<{ graph: string; id: string; class?: string }>()
const svg = ref('')

const config = {
  startOnLoad: false,
  securityLevel: 'loose' as const,
  theme: 'base' as const,
  themeVariables: {
    fontFamily: 'Onest, system-ui, sans-serif',
    primaryColor: '#E7DBFD',
    primaryBorderColor: '#7F42E1',
    primaryTextColor: '#191919',
    lineColor: '#7F42E1',
    secondaryColor: '#F4F4F4',
    tertiaryColor: '#FFFFFF',
    background: '#FFFFFF',
    mainBkg: '#E7DBFD',
    textColor: '#191919',
    actorBkg: '#E7DBFD',
    actorBorder: '#7F42E1',
    actorTextColor: '#191919',
    signalColor: '#191919',
    signalTextColor: '#191919',
    labelTextColor: '#191919',
    loopTextColor: '#191919',
    noteBkgColor: '#F4F4F4',
    noteBorderColor: '#CCCCCC',
    noteTextColor: '#191919',
  },
}

onMounted(async () => {
  try {
    const { default: mermaid } = await import('mermaid')
    mermaid.initialize(config)
    const { svg: code } = await mermaid.render(`${props.id}-svg`, decodeURIComponent(props.graph))
    svg.value = code
  } catch (e) {
    console.warn('Mermaid: ошибка отрисовки', e)
    svg.value = '<p class="sa-mermaid__error">Не удалось отрисовать диаграмму</p>'
  }
})
</script>

<template>
  <div class="sa-mermaid" :class="props.class ?? 'mermaid'" v-html="svg" />
</template>

<style scoped>
.sa-mermaid {
  background: #fff;
  border: 1px solid var(--sa-line);
  border-radius: 12px;
  padding: 16px;
  margin: 16px 0;
  overflow-x: auto;
  text-align: center;
}
.sa-mermaid :deep(svg) {
  max-width: 100%;
  height: auto;
}
/* На телефоне не сжимать крупные диаграммы до нечитаемости — прокрутка вбок */
@media (max-width: 700px) {
  .sa-mermaid {
    text-align: left;
    -webkit-overflow-scrolling: touch;
  }
  .sa-mermaid :deep(svg) {
    max-width: none !important;
    min-width: 640px;
  }
}
</style>
