import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { buildSidebar } from './sidebar.mts'

const srcDir = fileURLToPath(new URL('..', import.meta.url))

export default withMermaid(defineConfig({
  base: process.env.BASE ?? '/',
  lang: 'ru-RU',
  title: 'DDD',
  description: 'Domain-Driven Design для фронтенд-лида за неделю: язык, границы, тактика, нужен ли DDD на фронтенде и в эпоху ИИ',
  cleanUrls: true,
  lastUpdated: false,
  transformPageData(pageData) {
    const fm = pageData.frontmatter
    if (typeof fm.lesson === 'number') pageData.title = `Урок ${fm.lesson}. ${fm.title}`
  },
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700&display=swap',
      },
    ],
    ['meta', { name: 'theme-color', content: '#7F42E1' }],
  ],
  themeConfig: {
    siteTitle: 'DDD <small>для фронтенда</small>',
    sidebar: buildSidebar(srcDir),
    outline: { level: [2, 3], label: 'На странице' },
    docFooter: { prev: 'Назад', next: 'Дальше' },
    darkModeSwitchLabel: 'Тема',
    lightModeSwitchTitle: 'Светлая тема',
    darkModeSwitchTitle: 'Тёмная тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    langMenuLabel: 'Язык',
    notFound: {
      title: 'Страница не найдена',
      quote: 'Такой страницы нет. Вернитесь к урокам.',
      linkLabel: 'На главную',
      linkText: 'На главную',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
          modal: {
            displayDetails: 'Подробнее',
            resetButtonTitle: 'Сбросить',
            backButtonTitle: 'Закрыть',
            noResultsText: 'Ничего не найдено по запросу',
            footer: {
              selectText: 'выбрать',
              navigateText: 'перейти',
              closeText: 'закрыть',
            },
          },
        },
      },
    },
  },
  mermaid: {
    theme: 'base',
    themeVariables: {
      fontFamily: 'Onest, system-ui, sans-serif',
      primaryColor: '#E7DBFD',
      primaryBorderColor: '#7F42E1',
      primaryTextColor: '#191919',
      lineColor: '#7F42E1',
      secondaryColor: '#F4F4F4',
      tertiaryColor: '#FFFFFF',
      actorBkg: '#E7DBFD',
      actorBorder: '#7F42E1',
      signalColor: '#191919',
      noteBkgColor: '#F4F4F4',
      noteBorderColor: '#CCCCCC',
    },
  },
  vite: {
    optimizeDeps: { include: ['mermaid'] },
  },
}))
