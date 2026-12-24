import { PassThrough } from 'node:stream';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import App from '../src/App';
import ProjectPage from '../src/sections/ProjectPage';
import { meta, projects, social } from '../src/data/portfolio';
import { projectPages, siteOrigin } from '../src/data/projectPages';

export { siteOrigin };

export function renderHome(): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    let html = '';
    output.setEncoding('utf8');
    output.on('data', chunk => { html += chunk; });
    output.on('error', reject);
    output.on('end', () => resolve(html));
    const stream = renderToPipeableStream(<App />, {
      onAllReady() { stream.pipe(output); },
      onError(error) { reject(error); },
    });
  });
}

export function renderProfileData() {
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteOrigin + '/',
    mainEntity: {
      '@type': 'Person',
      name: meta.name,
      alternateName: meta.fullName,
      jobTitle: meta.title,
      url: siteOrigin + '/',
      image: siteOrigin + '/portrait.webp',
      sameAs: [social.github, social.linkedin],
    },
  };
  return JSON.stringify(profile).replaceAll('<', '\\u003c');
}

export function renderProjects() {
  return projectPages.map(page => ({
    path: page.path,
    title: page.title + ' | ' + meta.name,
    description: page.description,
    interactive: 'interactive' in page || !!projects.find(project => project.id === page.id)?.walkthrough,
    html: renderToString(<ProjectPage page={page} />),
  }));
}
