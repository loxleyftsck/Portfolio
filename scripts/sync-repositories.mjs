import { writeFile } from 'node:fs/promises';
import { projects } from '../src/data/portfolio.ts';

const owner = 'loxleyftsck';
const repositories = new Map();
let next = `https://api.github.com/users/${owner}/repos?per_page=100&type=owner`;
while (next) {
  const response = await fetch(next, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw Error(`GitHub returned HTTP ${response.status}. Existing dates were kept.`);
  const page = await response.json();
  if (!Array.isArray(page)) throw Error('Unexpected GitHub response. Existing dates were kept.');
  for (const repo of page) {
    if (!repo.private && !repo.fork && repo.owner?.login.toLowerCase() === owner) {
      if (!repo.created_at || !Number.isFinite(Date.parse(repo.created_at))) {
        throw Error(`Invalid timestamp for ${repo.full_name}. Existing dates were kept.`);
      }
      repositories.set(repo.html_url.toLowerCase(), { name: repo.name, createdAt: repo.created_at });
    }
  }
  next = response.headers.get('link')?.match(/<([^>]+)>; rel="next"/)?.[1];
}

const snapshot = Object.fromEntries(projects.flatMap(project => {
  const repo = repositories.get(project.github?.toLowerCase());
  return repo ? [[project.id, repo]] : [];
}));
if (!Object.keys(snapshot).length) throw Error('No portfolio repositories matched. Existing dates were kept.');
await writeFile(new URL('../src/data/repositories.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n');
console.log(`Updated ${Object.keys(snapshot).length} public repository dates.`);
