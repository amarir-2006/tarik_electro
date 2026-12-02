import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { getMetadata, matchRoute, render, site, staticPaths } from '../.prerender/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
if (site.origin) {
  const origin = new URL(site.origin)
  if (origin.protocol !== 'https:' || origin.origin !== site.origin) throw new Error('VITE_SITE_ORIGIN must be an HTTPS origin.')
}

for (const path of [...staticPaths, '/404.html']) {
  const { locale, head, content } = render(path)
  const html = template.replace('<html lang="fr" dir="ltr">', `<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace('content="noindex, nofollow, noarchive"', () => `content="${path === '/404.html' ? 'noindex' : site.robots}"`)
    .replace('<!--page-head-->', () => head)
    .replace('<!--page-content-->', () => content)
  const destination = path === '/404.html' ? 'dist/404.html' : join('dist', path, 'index.html')
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, html)
}

await writeFile('dist/_headers', `/*\n  X-Robots-Tag: ${site.robots}\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n`)
if (site.origin && !site.robots.includes('noindex')) {
  const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  const entries = staticPaths.filter(path => path !== '/').map(path => {
    const { canonical, alternates } = getMetadata(matchRoute(path))
    const links = alternates.map(({ locale, url }) =>
      `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(url)}" />`,
    ).join('\n')
    return `  <url>\n    <loc>${escapeXml(canonical)}</loc>\n${links}\n  </url>`
  }).join('\n')
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`
  await writeFile('dist/sitemap.xml', sitemap)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`)
}

console.log(`Pre-rendered ${staticPaths.length} pages and a 404 document.`)
