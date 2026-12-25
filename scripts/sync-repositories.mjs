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

// Include the team-owned repository without scanning unrelated repositories.
const teamRepo = await fetch('https://api.github.com/repos/raflishaista/balicall', {
  headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(15_000),
});
if (!teamRepo.ok) throw Error('Could not verify the BaliCall team repository. Existing dates were kept.');
const team = await teamRepo.json();
if (team.private || team.full_name.toLowerCase() !== 'raflishaista/balicall' || !Number.isFinite(Date.parse(team.created_at))) {
  throw Error('Unexpected BaliCall repository metadata. Existing dates were kept.');
}
repositories.set(team.html_url.toLowerCase(), { name: team.name, createdAt: team.created_at });

const snapshot = Object.fromEntries(projects.flatMap(project => {
  const repo = repositories.get(project.github?.toLowerCase());
  return repo ? [[project.id, repo]] : [];
}));
if (!Object.keys(snapshot).length) throw Error('No portfolio repositories matched. Existing dates were kept.');
await writeFile(new URL('../src/data/repositories.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n');
console.log(`Updated ${Object.keys(snapshot).length} public repository dates.`);
