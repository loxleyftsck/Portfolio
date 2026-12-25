import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronRight, Code2, Download, Search, X } from 'lucide-react';
import { GithubIcon } from '../components/ui/SocialIcons';
import { projects } from '../data/portfolio';
import { findProjectPageById } from '../data/projectPages';
import { skillGroups, sourceLink, type SkillExample } from '../data/skillEvidence';
import './Skills.css';

function resolveExample(example: SkillExample) {
  const project = projects.find(item => item.id === example.projectId);
  if (!project?.github) throw new Error('Missing source repository for ' + example.skill);
  const name = project.id === 'indogovrag' ? 'IndoGovRAG' : project.title;
  const slug = example.skill.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const dataset = example.dataset && sourceLink({ ...example, file: example.dataset }, project.github);
  return { ...example, name, slug, project, dataset, source: sourceLink(example, project.github) };
}

const groups = skillGroups.map(group => ({ ...group, skills: group.skills.map(resolveExample) }));
const allSkills = groups.flatMap(group => group.skills);
type Example = typeof allSkills[number];

export default function Skills() {
  const [group, setGroup] = useState(groups[0]);
  const [chosen, setChosen] = useState(group.skills[0]);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const matches = term ? allSkills.filter(item =>
    [item.skill, item.name, item.project.title].some(value => value.toLowerCase().includes(term))
  ) : group.skills;
  const active = matches.includes(chosen) ? chosen : matches[0];

  useEffect(() => {
    let frame = 0;
    const readHash = (event?: HashChangeEvent) => {
      cancelAnimationFrame(frame);
      const hash = window.location.hash;
      const example = allSkills.find(item => '#skills/' + item.slug === hash);
      if (example) {
        setChosen(example);
        setGroup(groups.find(item => item.skills.includes(example))!);
        setQuery('');
      }
      if (example || (!event && hash === '#skills')) {
        frame = requestAnimationFrame(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'instant' }));
      }
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', readHash);
    };
  }, []);

  function choose(item: Example) {
    setChosen(item);
    setGroup(groups.find(entry => entry.skills.includes(item))!);
    window.history.replaceState(window.history.state, '', '#skills/' + item.slug);
  }

  function pickGroup(next: typeof group) {
    setQuery('');
    choose(next.skills[0]);
  }

  function clear() {
    setQuery('');
    search.current?.focus({ preventScroll: true });
  }

  return <section id="skills" aria-labelledby="skills-title" className="section evidence-section">
    <div className="shell">
      <div className="evidence-header">
        <h2 id="skills-title">Skills with evidence<span className="accent">.</span></h2>
        <div className="evidence-tools">
          <label className="evidence-picker">
            <select aria-label="Skill category" value={term ? '' : group.label}
              onChange={event => pickGroup(groups.find(item => item.label === event.target.value) ?? group)}>
              <option disabled value="">Results</option>
              {groups.map(item => <option key={item.label}>{item.label}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
          <div className="evidence-search">
            <Search aria-hidden="true" size={18} />
            <input aria-label="Search skills or projects" placeholder="Skill or project" ref={search} type="search"
              value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => { if (event.key === 'Escape') clear(); }} />
            {query && <button type="button" aria-label="Clear skill search" onClick={clear}><X size={17} /></button>}
          </div>
        </div>
      </div>
      <div className="evidence-categories" role="group" aria-label="Skill categories">
        {groups.map(item => <button type="button" key={item.label} aria-pressed={!term && group === item}
          onClick={() => pickGroup(item)}>{item.label} <span>{item.skills.length}</span>
        </button>)}
      </div>
      <span role="status" className="sr-only">
        {matches.length} skills. {active && active.skill + ' in ' + active.name}
      </span>
      {active ? <div className="evidence-layout">
        <div className="evidence-list" role="group" aria-label="Select a skill" key={term ? 'results' : group.label}>
          {matches.map(item => <button key={item.slug} type="button" aria-pressed={item === active}
            aria-controls="skill-example" onClick={() => choose(item)}>
            {item.skill}
            <span>{item.name}</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>)}
        </div>
        <Evidence key={active.slug} item={active} />
      </div> : <div className="evidence-empty">
        <p>No skill or project matches “{query.trim()}”.</p>
        <button type="button" className="button button-quiet" onClick={clear}>Clear search</button>
      </div>}
    </div>
  </section>;
}

// Format short source excerpts as text only, including HTML and JSX.
const tokens = /('[^']*'|"[^"]*"|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*(?=\()|\b(?:if|const|let|return|new|def|export|from|import|async|function|class|for|in|True|False|None|await|ALTER|CREATE|SELECT|POLICY|USING|TABLE)\b)/g;
function highlight(line: string) {
  return line.split(tokens).map((token, i) => {
    if (i % 2 === 0) return token;
    const type = /^['"]/.test(token) ? 'string' : /^\d/.test(token) ? 'number' : 'keyword';
    return <span key={i} className={'syntax-' + type}>{token}</span>;
  });
}

function Evidence({ item }: { item: Example }) {
  const { project, source, name, file, summary, cell, code, firstLine } = item;
  const study = findProjectPageById(project.id);
  const poster = project.walkthrough?.poster ?? project.image?.src;
  const lines = code.split('\n');
  return <article className="evidence-panel" id="skill-example" aria-labelledby="skill-project">
    <div className="evidence-project">
      {poster && <img alt="" src={poster} width="160" height="90" loading="lazy" decoding="async" />}
      <div>
        <p>{item.skill}</p>
        <h3 id="skill-project">{name}</h3>
      </div>
    </div>
    <p className="evidence-summary">{summary}</p>
    <div className="evidence-editor">
      <div className="evidence-file">
        <Code2 size={18} aria-hidden="true" />
        <span>{file.replace(/^\//, '')}</span>
        <span>{cell ? 'Code cell ' + cell : 'L' + firstLine + '–' + (firstLine + lines.length - 1)}</span>
      </div>
      <pre aria-label={item.skill + ' code excerpt'}><code>{lines.map((line, i) =>
        <span className="evidence-line" key={i}>
          <span aria-hidden="true">{firstLine + i}</span>
          <span>{highlight(line)}{'\n'}</span>
        </span>)}</code></pre>
    </div>
    <div className="evidence-actions">
      {item.dataset ? <>
        <a className="button button-primary" href={source} download><Download size={16} /> Get Python script</a>
        <a href={item.dataset} target="_blank" rel="noopener noreferrer">Source data <ArrowUpRight size={16} /></a>
      </> : <>
        <a className="button button-primary" href={source} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={16} /> {cell ? 'Open notebook' : 'View source'} <ArrowUpRight size={15} />
        </a>
        <a href={study?.path ?? '#' + project.id}>{study ? 'Case study' : 'View project'} <ArrowUpRight size={16} /></a>
        {project.demo && project.id !== 'indogovrag' && <a href={project.demo} target="_blank" rel="noopener noreferrer">
          Live demo <ArrowUpRight size={16} />
        </a>}
      </>}
    </div>
  </article>;
}
