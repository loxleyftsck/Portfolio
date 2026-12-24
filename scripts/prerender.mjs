import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderHome, renderProfileData, renderProjects, siteOrigin } from '../dist-ssr/prerender.js';

const dist = new URL('../dist/', import.meta.url);
const home = new URL('index.html', dist);
const template = await readFile(home, 'utf8');
const emptyRoot = '<div id="root"></div>';
if (!template.includes(emptyRoot)) throw Error('Vite template is missing the root element.');

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const mainHtml = await renderHome();
const profileTag = '<script type="application/ld+json">' + renderProfileData() + '</script>';
await writeFile(home, template.replace('</head>', profileTag + '</head>')
  .replace(emptyRoot, () => `<div id="root">${mainHtml}</div>`));

const pages = renderProjects();
for (const page of pages) {
  const url = siteOrigin + page.path;
  const dir = new URL('.' + page.path, dist);
  const title = escape(page.title);
  const description = escape(page.description);
  const pageTemplate = page.interactive ? template : template
    .replace(/<script\b[^>]*type="module"[^>]*><\/script>/g, '')
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, '');
  const html = pageTemplate
    .replace(/^[ \t]*<meta name="google-site-verification"[^>]*>\r?\n/gm, '')
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]+/g, (_, prefix) => prefix + description)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]+/, (_, prefix) => prefix + title)
    .replace(/(<link\s+rel="canonical"\s+href="|<meta\s+property="og:url"\s+content=")[^"]+/g, (_, prefix) => prefix + url)
    .replace(emptyRoot, () => `<div id="root">${page.html}</div>`);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), html);
}

const locations = ['/', ...pages.map(page => page.path)].map(path => `  <url><loc>${siteOrigin}${path}</loc></url>`);
await writeFile(new URL('sitemap.xml', dist), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations,
  '</urlset>',
  '',
].join('\n'));
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
