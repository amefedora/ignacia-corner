
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { contentListPlugin } from './plugins/contentList.js'

export default defineUserConfig({
  lang: 'en-US',
  title: "Ignacia's Corner",
  description: 'A personal journal, a professional portfolio, and a little bit of everything in between.',


  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg'
      }
    ],
    [
      'meta',
      {
        name: 'theme-color',
        content: '#FFF8ED'
      }
    ],
    [
      'meta',
      {
        property: 'og:site_name',
        content: "Ignacia's Corner"
      }
    ],
    [
      'meta',
      {
        name: 'twitter:card',
        content: 'summary_large_image'
      }
    ]
  ],

  bundler: viteBundler(),

  plugins: [
  contentListPlugin()
  ],

  theme: defaultTheme({
    navbar: [
      {
        text: 'Home',
        link: '/',
      },
      {
        text: 'What I Do',
        children: [
          { text: 'Overview', link: '/what-i-do/' },
          { text: 'Studies', link: '/what-i-do/studies/' },
          { text: 'Career', link: '/what-i-do/career/' },
          { text: 'Projects', link: '/what-i-do/projects/' },
        ],
      },
      {
        text: 'What I Love',
        children: [
      { text: 'Overview', link: '/what-i-love/' },
      { text: 'Writings', link: '/what-i-love/writings/' },
      { text: 'Music', link: '/what-i-love/music/' },
      { text: 'Bookshelf', link: '/what-i-love/bookshelf/' },
      { text: 'Movies', link: '/what-i-love/movies/' },
      { text: 'Everything Else', link: '/what-i-love/everything-else/' },
    ],
      },
    ],
  }),

  
})
