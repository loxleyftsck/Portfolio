import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight, ChevronDown, RotateCcw } from 'lucide-react';
import { results } from '../data/impact';
import { findProjectPageById } from '../data/projectPages';
import useReducedMotion from '../hooks/useReducedMotion';
import { EncounterChart, ForecastChart, TestChart, TimingChart } from './ImpactCharts';
import './Impact.css';

type Result = typeof results[number];

const formatters = [0, 1].map(digits => new Intl.NumberFormat('en-US', {
  minimumFractionDigits: digits, maximumFractionDigits: digits,
}));

function Counter({ item, play }: { item: Result; play: boolean }) {
  const text = useRef<HTMLSpanElement>(null);
  const format = formatters[item.precision].format;
  const final = format(item.value);

  useEffect(() => {
    const target = text.current;
    if (!play || !target) return;
    let frame = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 950));
      target.textContent = format(item.value * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      target.textContent = final;
    };
  }, [item, play, format, final]);

  // Keep the exact result in the accessible name and in prerendered HTML.
  return <span className="impact-value" aria-hidden="true">
    <span ref={text}>{final}</span>{item.unit && <small>{item.unit}</small>}
  </span>;
}

function Chart({ item }: { item: Result }) {
  switch (item.id) {
    case 'transit-demand': return <ForecastChart data={item.data} />;
    case 'microllm': return <TimingChart />;
    case 'carl-dtn': return <EncounterChart />;
    case 'balicall': return <TestChart />;
  }
}

export default function Impact() {
  const [active, setActive] = useState<Result>(results[0]);
  const [replay, setReplay] = useState(0);
  const section = useRef<HTMLElement>(null);
  const stats = useRef<HTMLDivElement>(null);
  const visible = useInView(stats, { once: true, amount: .2 });
  const reduced = useReducedMotion();
  const play = visible && !reduced;
  const page = findProjectPageById(active.id);

  useEffect(() => {
    let frame = 0;
    function readHash(event?: HashChangeEvent) {
      const hash = window.location.hash;
      const match = results.find(item => hash === '#impact/' + item.id);
      if (match) setActive(match);
      cancelAnimationFrame(frame);
      if (match || (!event && hash === '#impact')) {
        frame = requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: 'instant' }));
      }
    }
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => {
      window.removeEventListener('hashchange', readHash);
      cancelAnimationFrame(frame);
    };
  }, []);

  function select(item: Result) {
    setActive(item);
    window.history.replaceState(window.history.state, '', '#impact/' + item.id);
  }

  return <section id="impact" className="section impact" ref={section} aria-labelledby="impact-heading">
    <div className="shell">
      <div className="impact-header">
        <h2 id="impact-heading">Engineering impact<span className="accent">.</span></h2>
        <button type="button" className="impact-replay" onClick={() => setReplay(n => n + 1)} aria-label="Replay statistics animation">
          <RotateCcw size={16} aria-hidden="true" /><span>Replay</span>
        </button>
      </div>
      <div ref={stats} className="impact-stats" role="group" aria-label="Choose a project result">
        {results.map(item => <button type="button" key={item.id} aria-pressed={active === item}
          aria-label={item.name + ', ' + formatters[item.precision].format(item.value) + item.unit + ' ' + item.metric}
          aria-controls="impact-result" onClick={() => select(item)}>
          <span className="impact-name">{item.name} <ChevronDown size={17} aria-hidden="true" /></span>
          <Counter key={replay} item={item} play={play} />
          <span className="impact-label">{item.metric}</span>
        </button>)}
      </div>
      <article id="impact-result" aria-labelledby="impact-title">
        <div className="impact-copy" aria-live="polite" aria-atomic="true">
          <h3 id="impact-title">{active.title}</h3>
          <p>{active.summary}</p>
          <p className="impact-note">{active.note}</p>
        </div>
        <div className="impact-chart" data-animate={play} key={active.id + replay}>
          <Chart item={active} />
        </div>
        <div className="impact-links">
          <a className="button button-primary" href={active.source} target="_blank" rel="noopener noreferrer">
            {active.id === 'carl-dtn' ? 'View dataset' : 'View report'} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href={page?.path ?? '#' + active.id}>
            {page ? 'Case study' : 'View project'} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  </section>;
}
