import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DoneButton from './components/DoneButton.vue'
import NavProgress from './components/NavProgress.vue'
import HomeProgress from './components/HomeProgress.vue'
import SidebarMarks from './components/SidebarMarks.vue'
import LessonHeader from './components/LessonHeader.vue'
import Quiz from './components/Quiz.vue'
import SaMermaid from './components/SaMermaid.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(NavProgress),
      'layout-bottom': () => h(SidebarMarks),
    }),
  enhanceApp({ app }) {
    app.component('DoneButton', DoneButton)
    app.component('HomeProgress', HomeProgress)
    app.component('LessonHeader', LessonHeader)
    app.component('Quiz', Quiz)
    // заменяем компонент плагина: всегда светлая тема диаграмм
    app.component('Mermaid', SaMermaid)
  },
} satisfies Theme
