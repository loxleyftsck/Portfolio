import useReducedMotion from '../hooks/useReducedMotion';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { Clapperboard, Minus, Plus, Search, X } from 'lucide-react';
import { projects, filters } from '../data/portfolio';
import type { Category, Project } from '../data/portfolio';
import ProjectCard from '../components/ui/ProjectCard';
import ProjectDetails from '../components/ui/ProjectDetails';
import { flagships } from '../data/flagships';
import Flagship from './Flagship';
import './Projects.css';

type Filter = 'all' | Category;
const firstProjects = [
  'karsahire', 'careeros', 'balicall', 'monitor-forecast-diagnose', 'microllm', 'indogovrag',
  'transit-demand', 'live-stt-lab', 'time-series-forecasting-dashboard',
];
const highlights = firstProjects.flatMap(id => projects.filter(project => project.id === id));
const orderedProjects = [
  ...highlights,
  ...projects.filter(project => !firstProjects.includes(project.id) && project.walkthrough),
  ...projects.filter(project => !project.walkthrough && !firstProjects.includes(project.id)),
];
const filmCount = projects.filter(project => project.walkthrough).length;
const featured = flagships.map(item => item.project);

export default function Projects() {
  const reducedMotion = useReducedMotion();
  const [filmsOnly, setFilmsOnly] = useState(false);
  const [cardAnchor, setCardAnchor] = useState('');
  const [active, setActive] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const galleryToggle = useRef<HTMLButtonElement>(null);
  const firstExtra = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<{ project: Project; playFilm: boolean; inReel: boolean } | null>(null);
  const [detailDirection, setDetailDirection] = useState<-1 | 1>(1);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);
  const searchInput = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    // Bookmarks to previously featured projects now lead to their gallery cards.
    const revealCard = () => {
      const id = window.location.hash.slice(1);
      const card = projects.find(item => item.id === id && !featured.includes(item));
      setCardAnchor(card?.id ?? '');
      if (!card) return;
      setActive('all');
      setFilmsOnly(false);
      setQuery('');
      setExpanded(true);
    };
    revealCard();
    // Client-only mounts can miss the browser's initial fragment scroll.
    const id = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      if (id === 'projects' || id === 'all-projects' || flagships.some(item => item.anchor === id)) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
    });
    window.addEventListener('hashchange', revealCard);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', revealCard);
    };
  }, []);

  // A collapsed card only has a scroll position after React commits the expanded grid.
  useEffect(() => {
    if (!cardAnchor) return;
    const frame = requestAnimationFrame(() => document.getElementById(cardAnchor)?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [cardAnchor]);

  const openDetails = (project: Project, trigger: HTMLButtonElement, playFilm = false, inReel = false) => {
    document.querySelectorAll<HTMLVideoElement>('video[data-preview]').forEach(player => player.pause());
    detailTrigger.current = trigger;
    setSelected({ project, playFilm, inReel });
  };
  const closeDetails = () => {
    setSelected(null);
    requestAnimationFrame(() => detailTrigger.current?.focus({ preventScroll: true }));
  };
  const search = query.trim().toLowerCase();
  const filtered = orderedProjects.filter(project =>
    (!filmsOnly || project.walkthrough) &&
    (active === 'all' || project.category.includes(active)) &&
    [project.title, project.description, project.trackSummary, project.result, ...project.tech, ...project.category]
      .join(' ').toLowerCase().includes(search));
  const canExpand = active === 'all' && !filmsOnly && !search && projects.length > highlights.length;
  const visible = canExpand && !expanded ? highlights : filtered;
  const browsing = selected?.inReel ? featured : visible;
  const selectedIndex = selected ? browsing.indexOf(selected.project) : -1;
  const navigateDetails = (direction: -1 | 1) => {
    if (!selected || selectedIndex < 0 || browsing.length < 2) return;
    const nextIndex = (selectedIndex + direction + browsing.length) % browsing.length;
    setDetailDirection(direction);
    setSelected({ ...selected, project: browsing[nextIndex], playFilm: false });
  };
  const toggleFromEnd = () => {
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      const target = expanded ? galleryToggle.current : firstExtra.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  };
  const searchAll = (term = '') => {
    if (!term) setExpanded(true);
    setActive('all');
    setFilmsOnly(false);
    setQuery(term);
    requestAnimationFrame(() => searchInput.current?.focus({ preventScroll: true }));
  };

  return (
    <section id="projects" className="section projects-section" onPlayCapture={event => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      event.currentTarget.querySelectorAll<HTMLVideoElement>('video[data-preview]').forEach(player => {
        if (player !== event.target) player.pause();
      });
    }}>
      <div className="shell">
        <Flagship onDetails={(project, trigger, play) => openDetails(project, trigger, play, true)} />
        <div className="work-head gallery-heading">
          <h2 id="all-projects">Project gallery<span className="accent">.</span></h2>
          <button type="button" className="film-filter" aria-pressed={filmsOnly}
            onClick={() => setFilmsOnly(!filmsOnly)}>
            <Clapperboard size={17} /> Films only <span>{filmCount}</span>
          </button>
        </div>
        <div className="project-toolbar">
          <div className="project-filter" role="group" aria-label="Filter projects">
            {filters.map(filter => <button type="button" key={filter.value}
              onClick={() => setActive(filter.value)} aria-pressed={active === filter.value}>
              {filter.label}
            </button>)}
          </div>
          <div className="project-search">
            <Search size={17} aria-hidden="true" />
            <label htmlFor="project-search" className="sr-only">Search projects</label>
            <input ref={searchInput} id="project-search" type="search" placeholder="Search projects or tools"
              value={query} onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" aria-label="Clear project search" onClick={() => {
              setQuery('');
              searchInput.current?.focus({ preventScroll: true });
            }}><X size={16} /></button>}
          </div>
        </div>
        <div className="gallery-summary">
          <ProjectCount value={visible.length} total={projects.length} />
          {canExpand && <button ref={galleryToggle} type="button" className="gallery-toggle"
            aria-controls="project-grid" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show highlights' : 'Show all projects'}
            {expanded ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          </button>}
        </div>
        {filtered.length === 0 && <motion.div className="project-empty"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
          <div className="empty-marker" aria-hidden="true"><span>SEARCH / 00</span><strong>0</strong></div>
          <div className="empty-content">
            <p>No projects match your search.</p>
            <span>Try a different term, or start with one of these:</span>
            <div className="empty-suggestions" aria-label="Suggested searches">
              {['Python', 'React', 'RAG'].map(term => <button type="button" key={term} onClick={() => searchAll(term)}>{term} <span aria-hidden="true">↗</span></button>)}
            </div>
            <button type="button" className="button button-quiet" onClick={() => searchAll()}>Show all projects <ArrowReset /></button>
          </div>
        </motion.div>}
        <div className="project-grid" id="project-grid">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index}
              ref={index === highlights.length ? firstExtra : undefined}
              hidden={index >= visible.length} anchor={featured.includes(project) ? undefined : project.id}
              onDetails={openDetails} />)}
          </AnimatePresence>
        </div>
        {canExpand && <div className="gallery-end">
          <button type="button" className="button button-quiet" aria-controls="project-grid"
            aria-expanded={expanded} onClick={toggleFromEnd}>
            {expanded ? 'Show highlights only' : `Show ${projects.length - highlights.length} more projects`}
            {expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
          </button>
        </div>}
      </div>
      {selected && <ProjectDetails project={selected.project} onClose={closeDetails} onNavigate={navigateDetails}
        index={selectedIndex} total={browsing.length} playFilm={selected.playFilm} direction={detailDirection} />}
    </section>
  );
}

function ProjectCount({ value, total }: { value: number; total: number }) {
  const countRef = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(countRef, { once: true, amount: 0.65 });
  const reduce = useReducedMotion();
  const count = useMotionValue(0);
  const label = useTransform(count, current => `${Math.round(current)} of ${total} projects`);
  const entered = useRef(false);

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      count.set(value);
      entered.current = true;
      return;
    }
    if (!entered.current) count.set(0);
    const controls = animate(count, value, {
      duration: entered.current ? 0.32 : 0.82,
      ease: [0.22, 1, 0.36, 1],
    });
    entered.current = true;
    return controls.stop;
  }, [count, isInView, reduce, value]);

  return (
    <p ref={countRef} className="project-count" role="status" aria-live="polite" aria-atomic="true">
      <motion.span aria-hidden="true">{label}</motion.span>
      <span className="sr-only">{value} of {total} projects</span>
    </p>
  );
}

function ArrowReset() { return <span aria-hidden="true">↗</span>; }
