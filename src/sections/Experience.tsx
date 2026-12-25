import { useEffect, useRef, useState } from 'react';
import TimelineItem from '../components/ui/TimelineItem';
import { ArrowUpRight, Plus } from 'lucide-react';
import { GithubIcon } from '../components/ui/SocialIcons';
import { buildYears } from '../data/buildHistory';
import { milestones } from '../data/milestones';
import { findProjectPageById } from '../data/projectPages';
import './Experience.css';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const total = buildYears.reduce((sum, group) => sum + group.entries.length, 0);
const first = milestones[0].id;

// Keep the complete repository history available in prerendered HTML without scripts.
function Archive() {
  return <noscript>
    {buildYears.map(({ year, entries }) => <details key={year}>
      <summary>{year} · {entries.length} repositories</summary>
      <ol>{entries.map(entry => <li key={entry.id}>
        <time dateTime={entry.isoDate}>{entry.date}</time> · <a href={entry.href}>{entry.title}</a>
      </li>)}</ol>
    </details>)}
  </noscript>;
}

function Career({ current, select }: { current: string; select: (value: string) => void }) {
  return <div className="career-path">
    {milestones.map(item =>
      <TimelineItem key={item.id} item={item} current={current} select={select} />
    )}
  </div>;
}

function RepositoryList({ group, month, select }: {
  group: typeof buildYears[number]; month: number; select: (value: string) => void;
}) {
  const entries = group.entries.filter(item => !month || item.month === month);
  const counts = months.map((_, i) => group.entries.filter(e => e.month === i + 1).length);
  const peak = Math.max(...counts);
  return <div className="repo-view">
    <div className="repo-header">
      <p>Selected public repositories by creation date in Jakarta time (UTC+7).</p>
      <div role="group" aria-label="Repository year">
        {buildYears.map(({ year, entries }) =>
          <button key={year} type="button" aria-pressed={group.year === year}
            onClick={() => select(year)}>{year} <small>{entries.length}</small></button>)}
      </div>
    </div>
    <div className="repo-months" role="group" aria-label="Filter by month created">
      {months.map((label, i) => <button type="button" key={label} disabled={!counts[i]}
        aria-pressed={month === i + 1} aria-label={label + ' ' + group.year + ', ' + counts[i] + (counts[i] === 1 ? ' repository' : ' repositories')}
        onClick={() => select(group.year + (month === i + 1 ? '' : '/' + (i + 1)))}>
        <span>{counts[i] || ''}</span>
        <i style={{ height: 40 * counts[i] / peak + 'px' }} />
        {label}
      </button>)}
    </div>
    <div className="repo-total">
      <span role="status">{entries.length} {entries.length === 1 ? 'repository' : 'repositories'} · {month ? months[month - 1] + ' ' : ''}{group.year}</span>
      <button type="button" aria-pressed={!month} onClick={() => select(group.year)}>All months</button>
    </div>
    <ol key={group.year + '-' + month}>
      {entries.map(item => {
        const page = findProjectPageById(item.id);
        return <li key={item.id}>
          <details>
            <summary>
              <time dateTime={item.isoDate}>{item.date}</time>
              <strong>{item.title}</strong>
              <small>{item.label ?? item.tech.slice(0, 2).join(' · ')}</small>
              <Plus size={18} aria-hidden="true" />
            </summary>
            <div className="repo-detail">
              <p>{item.summary}</p>
              <div className="journey-links">
                <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={16} />{item.repoName} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="text-link" href={page?.path ?? '#' + item.id}>
                  {page ? 'Case study' : 'View project'} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </details>
        </li>;
      })}
    </ol>
  </div>;
}

export default function Experience() {
  const [selected, setSelected] = useState(first);
  const root = useRef<HTMLElement>(null);
  const [key, filter] = selected.split('/');
  const group = buildYears.find(g => g.year === key);
  const month = Number(filter) || 0;

  useEffect(() => {
    let frame = 0;
    const sync = (event?: HashChangeEvent) => {
      const hash = window.location.hash;
      cancelAnimationFrame(frame);
      if (hash.startsWith('#experience/')) {
        const [id, m] = hash.slice('#experience/'.length).split('/');
        const year = buildYears.find(g => g.year === id);
        if (year) setSelected(year.entries.some(e => e.month === Number(m)) ? id + '/' + Number(m) : id);
        else setSelected(milestones.find(item => item.id === id)?.id ?? first);
      } else if (hash !== '#experience') return;
      else setSelected(first);
      if (!event || hash !== '#experience') {
        frame = requestAnimationFrame(() => root.current?.scrollIntoView({ behavior: 'instant' }));
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  function select(value: string) {
    setSelected(value);
    window.history.replaceState(window.history.state, '', '#experience/' + value);
  }

  return <section id="experience" ref={root} className="section journey" aria-labelledby="track-record-title">
    <div className="shell">
      <div className="journey-header">
        <h2 id="track-record-title">Experience &amp; track record<span className="accent">.</span></h2>
        <div className="journey-toggle" role="group" aria-label="Track record view">
          <button type="button" aria-pressed={!group} onClick={() => group && select(first)}>Experience</button>
          <button type="button" aria-pressed={!!group} onClick={() => !group && select(buildYears[0].year)}>
            <GithubIcon size={16} /> GitHub ({total})
          </button>
        </div>
      </div>
      {group ? <RepositoryList group={group} month={month} select={select} /> :
        <Career current={selected} select={select} />}
      <Archive />
    </div>
  </section>;
}
