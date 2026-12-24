import ProjectVideo from '../components/ui/ProjectVideo';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import { projects, type Project } from '../data/portfolio';
import { findProjectPageById } from '../data/projectPages';

const benchmarkSource = 'https://github.com/loxleyftsck/MicroLLM-PrivateStack/blob/d288017081600a217b8c722e10c17bc558cd1438/';

const studies = [
  {
    id: 'monitor-forecast-diagnose', label: 'DATA CENTER MONITORING / INTERNSHIP', title: 'THETA Monitoring',
    lead: 'A server can be overheating even when its temperature is forecast to fall.',
    problem: 'How can operators tell which servers need attention now, especially when sensors stop reporting?',
    approach: 'I worked on the dashboard and diagnostic assistant. We tied alerts to sensor readings, drew forecasts as dashed lines and flagged missing reports separately.',
    evidence: 'CPU and GPU forecasts at 1, 5 and 15 minutes',
    note: 'The public demo simulates 24 nodes across three racks. The film illustrates a reading from the anonymized internship screenshots.',
    imageLabel: 'OPERATOR WORKFLOW', flow: ['Read sensors', 'Check alerts', 'Compare racks'],
  },
  {
    id: 'indogovrag', label: 'DOCUMENT RETRIEVAL', title: 'Acuan',
    lead: 'Find the passage. Follow it to the source.',
    problem: 'Indonesian regulations are difficult to navigate when a useful answer is buried inside a long document.',
    approach: 'The portfolio demo searches a curated corpus with BM25 and returns extractive passages linked to their source.',
    evidence: '20 documents · 148 passages · curated snapshot, 24 Oct 2026',
    note: 'Standalone demo: no generative AI or full RAG pipeline. OCR text has not been verified against official documents.',
    imageLabel: 'WALKTHROUGH / REGULATION SEARCH', flow: ['Query', 'BM25 search', 'Source excerpts'],
  },
  {
    id: 'transit-demand', label: 'TIME-SERIES FORECASTING', title: 'Transit Demand Forecasting',
    lead: 'One-hour forecast: 40.7% lower mean absolute error than the previous-week baseline.',
    problem: 'Transit planning depends on knowing when and where passenger demand changes across a large network.',
    approach: 'A reproducible pipeline cleans hourly MTA data, trains LightGBM, and compares its predictions with a last-week baseline.',
    evidence: 'Test MAE: 25.06 LightGBM vs 42.24 last-week baseline · 428 stations',
    note: 'The one-hour result covers the full test set.',
    imageLabel: 'WALKTHROUGH / 24-HOUR BENCHMARK', flow: ['MTA data', 'LightGBM', 'Baseline comparison'],
  },
  {
    id: 'microllm', label: 'PRIVATE INFERENCE', title: 'MicroLLM-PrivateStack',
    lead: 'A closer look at private model serving.',
    problem: 'Running an LLM locally requires trade-offs between available memory, inference speed, and application security.',
    approach: 'A private inference stack combines an API layer, caching, inference, validation, and audit logging.',
    evidence: 'DeepSeek-R1-1.5B · 5 Feb 2026 · First query 3.32 s · Next four ≈80 ms each with caching enabled',
    note: 'The stress test reports end-to-end latency. Hardware and peak RAM were unreported. A separate timing report estimates generation at 15–20 tokens/s.',
    imageLabel: 'ARCHITECTURE / PRIVATE LLM STACK', flow: ['API', 'Cache / inference', 'Audit log'],
  },
] as const;

function InferenceFlow({ src, alt }: { src: string; alt: string }) {
  const [run, setRun] = useState(0);
  return <>
    <div className="inference-diagram">
      <img src={src} alt={alt} loading="lazy" width="1200" height="800" />
      {run > 0 && (
        <svg key={run} viewBox="0 0 1200 800" aria-hidden="true">
          {/* Match the boxes in microllm-flow.svg. Logging branches from inference. */}
          {[65, 360, 655, 950].map((x, i) => (
            <rect key={x} x={x} y="225" width={i === 3 ? 185 : 225} height="175" rx="12"
              style={{ animationDelay: i * 0.8 + 's' }} />
          ))}
          <rect x="655" y="515" width="225" height="125" rx="12" style={{ animationDelay: '2.4s' }} />
        </svg>
      )}
    </div>
    <button type="button" className="scene-pause trace-request" onClick={() => setRun(value => value + 1)}>
      {run ? 'Replay request' : 'Trace a request'}
    </button>
  </>;
}

function WorkflowPreview({ project }: { project: Project }) {
  const { gallery = [], walkthrough } = project;
  const diagram = project.id === 'microllm' ? project.image : undefined;
  const [view, setView] = useState<number | 'film' | 'diagram'>(walkthrough ? 'film' : diagram ? 'diagram' : 0);
  const screen = typeof view === 'number' ? gallery[view] : undefined;
  return <div className="workflow-preview">
    <div className="workflow-controls" role="group" aria-label={project.title + ' views'}>
      {walkthrough && <button type="button" aria-pressed={view === 'film'} onClick={() => setView('film')}
        aria-label="Film · 15s with sound">Film · 15s</button>}
      {diagram && <button type="button" aria-pressed={view === 'diagram'} onClick={() => setView('diagram')}>
        Diagram
      </button>}
      {gallery.slice(0, 4).map((item, i) => (
        <button key={item.src} type="button" aria-pressed={view === i} onClick={() => setView(i)}>
          {item.label}
        </button>
      ))}
    </div>
    {view === 'diagram' && diagram ? (
      <InferenceFlow src={diagram.src} alt={diagram.alt} />
    ) : screen ? (
      <a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size ' + screen.label + ' screenshot in a new tab'}>
        <img src={screen.src} alt={screen.alt} loading="lazy" decoding="async" />
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    ) : <ProjectVideo project={project} />}
    <p aria-live="polite">{view === 'diagram' ? 'Follow a request through the API, cache and local model. The audit log records the inference step.' : screen?.caption ?? walkthrough?.caption}</p>
  </div>;
}

export default function Flagship() {
  return <div className="flagship" aria-labelledby="flagship-title">
    <Reveal className="flagship-heading">
      <div><p className="flagship-kicker">SELECTED CASE STUDIES / 01—{String(studies.length).padStart(2, '0')}</p><h2 id="flagship-title">A closer look.<br /><span className="muted-heading">From idea to system.</span></h2></div>
      <div className="flagship-intro"><p>Explore how I approach server monitoring, document search, demand forecasting and private model inference.</p><a href="#all-projects">Browse all projects <ArrowUpRight size={15} /></a></div>
    </Reveal>
    <div className="flagship-list">
      {studies.map((study, index) => {
        const project = projects.find(item => item.id === study.id);
        if (!project?.image) return null;
        const page = findProjectPageById(study.id);
        const hasViews = study.id === 'microllm' || (study.id === 'monitor-forecast-diagnose' && project.gallery);
        const anchor = study.id === 'monitor-forecast-diagnose' ? 'theta-monitoring' : study.id === 'microllm' ? 'microllm' : undefined;
        return <Reveal key={study.id} className="flagship-reveal" delay={index * 0.075}>
          <article className="flagship-case" id={anchor}>
            <div className="flagship-content">
              <div className="flagship-meta"><span>CASE STUDY / {String(index + 1).padStart(2, '0')}</span><span>{study.label}</span></div>
              <h3>{study.title}</h3><p className="flagship-lead">{study.lead}</p>
              <dl className="flagship-story"><div><dt>THE QUESTION</dt><dd>{study.problem}</dd></div><div><dt>THE APPROACH</dt><dd>{study.approach}</dd></div></dl>
              <div className="case-flow"><p>PROCESS / SIMPLIFIED</p><ol>{study.flow.map(step => <li key={step}>{step}</li>)}</ol></div>
              <p className="flagship-evidence">{study.evidence}</p>
              <div className="flagship-actions">
                {page && study.id === 'monitor-forecast-diagnose' && <a href={page.path}>Read case study <ArrowUpRight size={15} /></a>}
                {study.id === 'microllm' && <>
                  <a href={benchmarkSource + 'docs/STRESS_TEST_RESULTS_2026-02-05.md'} target="_blank" rel="noopener noreferrer">Stress test <ArrowUpRight size={15} /></a>
                  <a href={benchmarkSource + 'docs/TEMPORAL_PERFORMANCE_REPORT.md'} target="_blank" rel="noopener noreferrer">Timing estimate <ArrowUpRight size={15} /></a>
                  <a href={benchmarkSource + 'tests/stress-test-auth.ps1'} target="_blank" rel="noopener noreferrer">Test script <ArrowUpRight size={15} /></a>
                </>}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15} /></a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{project.githubLabel ?? 'View source'} <ArrowUpRight size={15} /></a>}
              </div>
            </div>
            <figure className="flagship-figure">
              {hasViews ? (
                <WorkflowPreview project={project} />
              ) : project.walkthrough ? (
                <ProjectVideo project={project} />
              ) : (
                <div className="flagship-image">
                  <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
                </div>
              )}
              <figcaption><span>{study.imageLabel}</span><span>{!hasViews && project.walkthrough?.caption} {study.note}</span></figcaption>
            </figure>
          </article>
        </Reveal>;
      })}
    </div>
  </div>;
}
