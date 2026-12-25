import { projects } from './portfolio';
import repositories from './repositories.json';

type Repository = { name: string; createdAt: string };
const snapshot: Record<string, Repository> = repositories;
const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta',
});
const formatYear = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Jakarta' });

const month = new Intl.DateTimeFormat('en', { month: 'numeric', timeZone: 'Asia/Jakarta' });

const entries = projects.flatMap(project => {
  const repository = snapshot[project.id];
  if (!repository || !project.github) return [];
  const date = new Date(repository.createdAt);
  return [{
    id: project.id,
    title: project.title,
    summary: project.trackSummary ?? project.description,
    repoName: repository.name,
    label: project.githubLabel,
    month: Number(month.format(date)),
    tech: project.tech,
    href: project.github,
    isoDate: repository.createdAt,
    date: formatDate.format(date),
    year: formatYear.format(date),
  }];
}).sort((a, b) => b.isoDate.localeCompare(a.isoDate) || a.title.localeCompare(b.title));

export const buildYears = Array.from(new Set(entries.map(entry => entry.year)), year => ({
  year,
  entries: entries.filter(entry => entry.year === year),
}));
