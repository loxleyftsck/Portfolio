import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { flagships } from '../data/flagships';
import FilmPreview, { type OpenProject } from '../components/ui/FilmPreview';

function number(value: number) {
  return String(value).padStart(2, '0');
}

export default function Flagship({ onDetails }: { onDetails: OpenProject }) {
  const [index, setIndex] = useState(0);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const current = flagships[index];
  const { project } = current;

  useEffect(() => {
    const sync = () => {
      const match = flagships.findIndex(item => '#' + item.anchor === window.location.hash);
      if (match !== -1) setIndex(match);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function select(next: number) {
    const position = (next + flagships.length) % flagships.length;
    setIndex(position);
    window.history.replaceState(window.history.state, '', '#' + flagships[position].anchor);
    return position;
  }

  return <section className="flagship" aria-labelledby="flagship-title">
    {flagships.map(item => <span key={item.id} id={item.anchor} className="work-anchor" aria-hidden="true" />)}
    <div className="work-head">
      <h2 id="flagship-title">Selected work<span className="accent">.</span></h2>
      <a href="#all-projects"><span>Project </span>Gallery <ArrowDown size={16} /></a>
    </div>
    <article className="feature-stage" aria-label="Flagship project">
      <div key={current.id} className="feature-screen"
        onTouchStart={({ touches }) => {
          gesture.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchCancel={() => { gesture.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          const start = gesture.current;
          gesture.current = null;
          if (!start) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) select(index + (dx < 0 ? 1 : -1));
        }}>
        <FilmPreview project={project} onDetails={onDetails} />
      </div>
      <div className="feature-text">
        <div className="feature-nav">
          <span className="work-mono"><b>{number(index + 1)}</b> / {number(flagships.length)}</span>
          <span className="feature-field">{current.field}</span>
          <button type="button" aria-label="Previous flagship" onClick={() => select(index - 1)}><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Next flagship" onClick={() => select(index + 1)}><ArrowRight size={19} /></button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="feature-copy" key={current.id}>
            <h3>{current.id === 'indogovrag' ? current.label : project.title}</h3>
            <p>{current.summary}</p>
            <ul>{current.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <div className="feature-links">
              <a className="button button-primary" href={current.path}>Read case study <ArrowUpRight size={17} /></a>
              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} /></a>
              ) : (
                <a href={project.github} target="_blank" rel="noopener noreferrer">{project.githubLabel ?? 'Source'} <ArrowUpRight size={16} /></a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
    <div className="feature-strip" role="group" aria-label="Choose a flagship project"
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const focused = Array.from(event.currentTarget.children).indexOf(event.target as Element);
          const position = select(focused + (event.key === 'ArrowRight' ? 1 : -1));
          event.currentTarget.querySelectorAll('button')[position]?.focus({ preventScroll: true });
        }
      }}>
      {flagships.map((item, i) => <button key={item.id} type="button" aria-pressed={index === i}
        aria-label={item.project.title} onClick={() => select(i)}>
        <img src={item.project.walkthrough?.poster ?? item.project.image?.src} alt="" width="112" height="63" loading="lazy" />
        <span><small aria-hidden="true">{number(i + 1)}</small>{item.label}<span>{item.suffix}</span></span>
      </button>)}
    </div>
  </section>;
}
