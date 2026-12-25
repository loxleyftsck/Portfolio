import ProjectVideo from '../components/ui/ProjectVideo';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import { projects, type Project } from '../data/portfolio';
import { benchmarkSource, findProjectPageById } from '../data/projectPages';

const studies = [
  {
    id: 'balicall', label: 'REAL-TIME SPEECH / TEAM PROJECT', title: 'BaliCall',
    lead: 'Who said they’d send the schedule on Friday?',
    problem: 'Two teammates share a microphone. Can the team tell who made a commitment when they check the notes later?',
    approach: 'Our team built video calls with recording and AI minutes. I added live Indonesian transcription with participant labels and optional speaker separation for shared microphones.',
    evidence: 'SEA-ASR-ID · Optional Nemotron diarization · 45-second session recovery window',
    note: 'Try Speaker labels to compare microphone setups.',
    imageLabel: 'BALICALL / TEAM PROJECT', flow: ['Join the call', 'Label each speaker', 'Review the minutes'],
  },
  {
    id: 'karsahire', label: 'RECRUITMENT / TEXT RETRIEVAL', title: 'KarsaHire',
    lead: 'What did an 88/100 score miss?',
    problem: 'The CV describes a launch across three teams. Why did the matcher find no evidence of collaboration?',
    approach: 'I built a local tool that shows which words matched each requirement. Recruiters can check the original CV and bring unresolved questions to the interview.',
    evidence: 'Synthetic CV · 3 required skills matched · 1 of 2 preferred skills matched',
    note: 'Explore the review, job search and interview screens.',
    imageLabel: 'KARSAHIRE / LOCAL PROTOTYPE', flow: ['Agree on criteria', 'Check the CV', 'Ask a follow-up'],
  },
  {
    id: 'careeros', label: 'JOB MATCHING / AI AGENTS', title: 'CareerOS',
    lead: 'An 86% match. What should I practise?',
    problem: 'A backend role calls for Python, FastAPI and Docker. The applicant’s CV only mentions the first two.',
    approach: 'I built Job Radar to show which requirements match a profile. Interview Coach uses a gap in the selected role to ask how the applicant would package a Python API with Docker.',
    evidence: 'Three sample roles · One interview exercise',
    note: 'The scores and companies are fictional.',
    imageLabel: 'CAREEROS / ILLUSTRATED DEMO', flow: ['Compare roles', 'Check the gap', 'Practise an answer'],
  },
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
    note: 'The demo extracts text directly. The OCR text is unverified.',
    imageLabel: 'REGULATION SEARCH / 15s FILM WITH SOUND', flow: ['Query', 'BM25 search', 'Source excerpts'],
  },
  {
    id: 'transit-demand', label: 'TIME-SERIES FORECASTING', title: 'Transit Demand Forecasting',
    lead: 'One-hour forecast: 40.7% lower mean absolute error than the previous-week baseline.',
    problem: 'Transit planning depends on knowing when and where passenger demand changes across a large network.',
    approach: 'A reproducible pipeline cleans hourly MTA data, trains LightGBM, and compares its predictions with a last-week baseline.',
    evidence: 'Test MAE: 25.06 LightGBM vs 42.24 last-week baseline · 428 stations',
    note: 'The 40.7% reduction covers all 428 stations.',
    imageLabel: 'ONE-HOUR FORECAST / 15s FILM WITH SOUND', flow: ['MTA data', 'LightGBM', 'Baseline comparison'],
  },
  {
    id: 'microllm', label: 'PRIVATE INFERENCE', title: 'MicroLLM-PrivateStack',
    lead: 'When can a local model skip a second inference?',
    problem: 'Running an LLM locally requires trade-offs between available memory, inference speed, and application security.',
    approach: 'A private inference stack combines an API layer, caching, inference, validation, and audit logging.',
    evidence: 'DeepSeek-R1-1.5B · 5 Feb 2026 · First query 3.32 s · Next four ≈80 ms each with caching enabled',
    note: 'The test measured end-to-end response times for five requests. The first included model warm-up. Hardware and peak RAM were unreported.',
    imageLabel: 'ARCHITECTURE / PRIVATE LLM STACK', flow: ['API', 'Cache / inference', 'Audit log'],
  },
  {
    id: 'live-stt-lab', label: 'SPEECH RECOGNITION', title: 'Live STT Lab',
    lead: 'Did you hear “desk” or “deck”?',
    problem: 'How quickly does each adapter produce a caption, and which words does it miss?',
    approach: 'I stream the same audio to both adapters, time their captions in the browser and compare the saved transcripts with a reference.',
    evidence: 'Word error rate on one simulated sentence · A 0% · B 14.3% (1 of 7 words)',
    note: 'The film uses a single seven-word example.',
    imageLabel: 'LIVE A/B / 15s FILM WITH SOUND', flow: ['Record once', 'Compare captions', 'Score errors'],
  },
  {
    id: 'captcha-kucing', label: 'PIXEL ART / BROWSER GAME', title: 'CAPTCHA Kucing',
    lead: 'Can you prove you’re a cat?',
    problem: 'How do you teach a player when to stop pushing a mug without interrupting the game?',
    approach: 'I drew the scene from two angles. You see the cat on the desk and the book in the owner’s hands. When the book drops, let go and look innocent.',
    evidence: '4 playable cats · 6 challenges · 1 offline HTML file',
    note: 'Play the full game to earn a certificate from Klub Meong.',
    imageLabel: 'GAME TRAILER / 15s WITH SOUND', flow: ['Pick a cat', 'Pass six tests', 'Get certified'],
  },
  {
    id: 'ai-signal-desk', label: 'AI DEVELOPER TOOLS', title: 'AI Signal Desk',
    lead: 'Find an agent skill that fits your setup.',
    problem: 'Can I tell whether a skill will work with my database and AI client before installing it?',
    approach: 'I grouped skills by task and put the supported clients on each card. Quick view lists the runtime and permissions, with a link to inspect the source.',
    evidence: 'PostgreSQL inspector · Node.js 20+ · Read-only access · MCP client',
    note: 'The case study includes the original screen recording.',
    imageLabel: 'AGENT SKILLS / 15s FILM WITH SOUND', flow: ['Filter by task', 'Check requirements', 'Inspect source'],
  },
  {
    id: 'ritma', label: 'CYCLE TRACKING / WELLNESS', title: 'RITMA / LUNARA',
    lead: 'From a daily check-in to a month of patterns.',
    problem: 'How can someone explore their cycle, sleep and mood together while keeping control of what they share?',
    approach: 'I built a daily log around a cycle calendar. Lunar Wrapped turns those entries into four monthly stories. Each question to Lumi has its own choice about including a personal summary.',
    evidence: 'Encrypted SQLite storage · Optional local Ollama · English and Indonesian',
    note: 'Open the gallery at any chapter to explore the interface.',
    imageLabel: 'LUNARA / 58s FILM WITH SOUND', flow: ['Log a day', 'Explore patterns', 'Choose what to share'],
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
  const length = (walkthrough?.durationSeconds ?? 15) + 's';
  return <div className="workflow-preview" data-workflow={project.id}>
    <div className="workflow-controls" role="group" aria-label={project.title + ' views'}>
      {walkthrough && <button type="button" aria-pressed={view === 'film'} onClick={() => setView('film')}
        aria-label={'Film · ' + length + ' with sound'}>Film · {length}</button>}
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
      <div className="flagship-intro"><p>Explore how I build and test AI systems, from forecasting subway demand to comparing speech models. For a change of pace, try my pixel-art cat game.</p><a href="#all-projects">Browse project gallery <ArrowUpRight size={15} /></a></div>
    </Reveal>
    <div className="flagship-list">
      {studies.map((study, index) => {
        const project = projects.find(item => item.id === study.id);
        if (!project?.image) return null;
        const page = findProjectPageById(study.id);
        const hasViews = ['balicall', 'karsahire', 'careeros', 'microllm', 'monitor-forecast-diagnose'].includes(study.id);
        const anchor = study.id === 'indogovrag' ? 'acuan' : study.id === 'monitor-forecast-diagnose' ? 'theta-monitoring' : study.id;
        return <Reveal key={study.id} className="flagship-reveal" delay={index * 0.075}>
          <article className="flagship-case" id={anchor}>
            <div className="flagship-content">
              <div className="flagship-meta"><span>CASE STUDY / {String(index + 1).padStart(2, '0')}</span><span>{study.label}</span></div>
              <h3>{study.title}</h3><p className="flagship-lead">{study.lead}</p>
              <dl className="flagship-story"><div><dt>THE QUESTION</dt><dd>{study.problem}</dd></div><div><dt>THE APPROACH</dt><dd>{study.approach}</dd></div></dl>
              <div className="case-flow"><p>PROCESS / SIMPLIFIED</p><ol>{study.flow.map(step => <li key={step}>{step}</li>)}</ol></div>
              <p className="flagship-evidence">{study.evidence}</p>
              <div className="flagship-actions">
                {page && <a href={page.path}>Read case study <ArrowUpRight size={15} /></a>}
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
