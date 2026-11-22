import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { renderVideoLessons } from './scripts/video-lessons.js'

const lessonScripts = 'docs/roteiros-videoaulas-cappyo.md'
const landingPage = resolve(import.meta.dirname, 'index.html')
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteAddress = process.env.CAPPYO_SITE_URL || (productionHost && `https://${productionHost}`)
const siteUrl = siteAddress ? new URL(siteAddress) : null

if (siteUrl) {
  if (siteUrl.protocol !== 'https:' || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
    throw new Error('CAPPYO_SITE_URL deve ser uma URL HTTPS sem credenciais, parâmetros ou fragmento.')
  }
  if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/'
}

export default defineConfig({
  appType: 'mpa',
  base: './',
  build: {
    rolldownOptions: {
      input: [
        landingPage,
        resolve(import.meta.dirname, 'docs/index.html'),
        resolve(import.meta.dirname, 'docs/roteiro.html'),
      ],
    },
  },
  plugins: [
    {
      name: 'cappyo-video-lessons',
      transformIndexHtml: {
        order: 'pre',
        handler(html, { filename }) {
          if (filename === landingPage) return html.replace('<!-- video-lessons -->', renderVideoLessons)
        },
      },
    },
    {
      name: 'cappyo-sharing-metadata',
      transformIndexHtml(_html, { filename }) {
        if (filename !== landingPage) return

        const tags = []
        if (process.env.VERCEL_ENV === 'preview') {
          tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } })
        }
        if (siteUrl) {
          tags.push(
            { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:image', content: new URL('media/compartilhar-cappyo.png', siteUrl).href } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Cappyo: sua primeira consulta SQL e o resultado no aplicativo.' } },
            { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
          )
        }
        return tags
      },
    },
    {
      name: 'cappyo-lesson-scripts',
      apply: 'build',
      async generateBundle() {
        const sourcePath = resolve(import.meta.dirname, lessonScripts)
        this.addWatchFile(sourcePath)
        this.emitFile({
          type: 'asset',
          fileName: lessonScripts,
          source: await readFile(sourcePath),
        })
      },
    },
  ],
})
