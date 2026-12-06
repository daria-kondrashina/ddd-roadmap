<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useData } from 'vitepress'

interface Item {
  q: string
  options: string[]
  correct: number
  why: string
}

const { frontmatter } = useData()
const items = computed<Item[]>(() => frontmatter.value.quiz ?? [])
const picked = reactive<Record<number, number>>({})

const answered = computed(() => Object.keys(picked).length)
const right = computed(() => items.value.filter((it, i) => picked[i] === it.correct).length)

function pick(i: number, o: number) {
  if (picked[i] === undefined) picked[i] = o
}
function reset() {
  for (const k of Object.keys(picked)) delete picked[Number(k)]
}
function cls(i: number, o: number) {
  if (picked[i] === undefined) return ''
  if (o === items.value[i].correct) return 'is-ok'
  return picked[i] === o ? 'is-bad' : 'is-off'
}
</script>

<template>
  <div class="sa-quiz">
    <p class="sa-quiz__hint">По памяти, без возврата к тексту: усилие вспомнить закрепляет знание.</p>
    <div v-for="(it, i) in items" :key="i" class="sa-quiz__q">
      <p class="sa-quiz__text">{{ i + 1 }}. {{ it.q }}</p>
      <button
        v-for="(opt, o) in it.options"
        :key="o"
        type="button"
        class="sa-quiz__opt"
        :class="cls(i, o)"
        :disabled="picked[i] !== undefined"
        @click="pick(i, o)"
      >
        {{ opt }}
      </button>
      <p v-if="picked[i] !== undefined" class="sa-quiz__why">
        <strong>{{ picked[i] === it.correct ? 'Верно.' : 'Не совсем.' }}</strong> {{ it.why }}
      </p>
    </div>
    <div class="sa-quiz__score">
      <span>Верно: {{ right }} из {{ answered }} · всего вопросов {{ items.length }}</span>
      <button v-if="answered" type="button" class="sa-quiz__reset" @click="reset">Пройти заново</button>
    </div>
  </div>
</template>

<style scoped>
.sa-quiz__hint {
  color: var(--sa-ink-2);
  font-size: 14px;
}
.sa-quiz__q {
  background: var(--sa-surface);
  border-radius: 16px;
  padding: 18px 20px;
  margin: 12px 0;
}
.vp-doc .sa-quiz__text {
  font-weight: 600;
  margin: 0 0 12px;
}
.sa-quiz__opt {
  display: block;
  width: 100%;
  text-align: left;
  background: var(--vp-c-bg);
  border: 1px solid var(--sa-line);
  border-radius: 12px;
  padding: 10px 14px;
  margin: 8px 0;
  font-size: 15px;
  line-height: 1.5;
  transition: border-color 0.2s;
}
.sa-quiz__opt:not(:disabled):hover {
  border-color: var(--sa-brand);
}
.sa-quiz__opt:disabled {
  cursor: default;
}
.sa-quiz__opt.is-ok {
  border-color: #2e9e5b;
  background: rgba(46, 158, 91, 0.1);
}
.sa-quiz__opt.is-bad {
  border-color: #d64545;
  background: rgba(214, 69, 69, 0.1);
}
.sa-quiz__opt.is-off {
  opacity: 0.55;
}
.vp-doc .sa-quiz__why {
  margin: 10px 0 0;
  font-size: 15px;
}
.sa-quiz__score {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  font-weight: 600;
  margin-top: 16px;
}
.sa-quiz__reset {
  color: var(--sa-brand);
  font-weight: 600;
}
</style>
