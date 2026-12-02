
const sections = [
  {
    name: 'projects',
    path: '/what-i-do/projects/'
  },
  {
    name: 'career',
    path: '/what-i-do/career/'
  },
  {
    name: 'writings',
    path: '/what-i-love/writings/'
  },
  {
    name: 'bookshelf',
    path: '/what-i-love/bookshelf/'
  },
  {
    name: 'studies',
    path: '/what-i-do/studies/'
  }
]

function calculateReadingTime(content = '') {
  const plainText = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .trim()

  const wordCount = plainText
    .split(/\s+/)
    .filter(Boolean)
    .length

  return Math.max(1, Math.ceil(wordCount / 200))
}

async function generateContent(app) {
  for (const section of sections) {
    const content = app.pages
      .filter(page =>
        page.path.startsWith(section.path) &&
        page.path !== section.path
      )
      .map(page => ({
        title: page.title,
        description: page.frontmatter.description || '',
        category: page.frontmatter.category || '',
        status: page.frontmatter.status || '',
        date: page.frontmatter.date || '',
        tags: page.frontmatter.tags || [],
        readingTime: calculateReadingTime(page.content),
        author: page.frontmatter.author || '',
        cover: page.frontmatter.cover || '',
        genre: page.frontmatter.genre || '',
        link: page.path
      }))
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime() || 0
        const dateB = new Date(b.date).getTime() || 0

        return dateB - dateA
      })

    await app.writeTemp(
      `${section.name}.js`,
      `export const ${section.name} = ${JSON.stringify(content, null, 2)}`
    )

    console.log(
      `[ContentList] ${section.name}: ${content.length} items generated`
    )
  }
}

export const contentListPlugin = () => {
  let appInstance

  return {
    name: 'content-list',

    async onPrepared(app) {
      appInstance = app
      await generateContent(appInstance)
    },

    async onPageUpdated() {
      if (appInstance) {
        await generateContent(appInstance)
      }
    }
  }
}
