
async function generateProjects(app) {
  const projects = app.pages
    .filter(page =>
      page.path.startsWith('/what-i-do/projects/') &&
      page.path !== '/what-i-do/projects/'
    )
    .map(page => ({
      title: page.title,
      description: page.frontmatter.description || '',
      category: page.frontmatter.category || '',
      status: page.frontmatter.status || '',
      date: page.frontmatter.date || '',
      tags: page.frontmatter.tags || [],
      link: page.path
    }))
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime()
      const dateB = new Date(b.date).getTime()

      return dateB - dateA
    })


  await app.writeTemp(
    'projects.js',
    `export const projects = ${JSON.stringify(projects, null, 2)}`
  )

  console.log('[ProjectList] Metadata generated')
}

export const projectListPlugin = () => {
  let appInstance

  return {
    name: 'project-list',

    async onPrepared(app) {
      appInstance = app
      await generateProjects(appInstance)
    },

    async onPageUpdated() {
      console.log('[ProjectList] Page change detected')

      if (appInstance) {
        await generateProjects(appInstance)
      }
    }
  }
}
