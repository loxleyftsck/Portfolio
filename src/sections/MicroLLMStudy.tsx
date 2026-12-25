import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Cpu, Database, MessageSquareText, RotateCcw, Send, ShieldCheck, Waypoints } from 'lucide-react';
import ProjectVideo from '../components/ui/ProjectVideo';
import { meta, type Project } from '../data/portfolio';
import { benchmarkSource } from '../data/projectPages';
import { timings } from '../data/impact';

const stages = [
  { icon: Waypoints, name: 'API', miss: 'Authorized' },
  { icon: Database, name: 'Private cache', miss: 'Miss', hit: 'Exact match' },
  { icon: Cpu, name: 'Local model', miss: 'Generate', hit: 'Bypassed' },
  { icon: ShieldCheck, name: 'Output check', miss: 'Approved' },
  { icon: MessageSquareText, name: 'Reply', miss: 'Save & return', hit: 'Return' },
];

function RequestTrace() {
  const [workspace, setWorkspace] = useState('A');
  const [trace, setTrace] = useState({ count: 0, last: '', hit: false, cached: new Set<string>() });
  const { count, last, hit, cached } = trace;
  const nextHit = cached.has(workspace);
  return <section className="micro-trace" id="trace">
    <div>
      <span className="micro-label">01 / Interactive simulation</span>
      <h2>One prompt, two paths.</h2>
      <p>Send the same prompt twice, then switch workspaces. The user, model, corpus and generation settings stay the same.</p>
    </div>
    <div className="micro-console">
      <div className="micro-toolbar">
        <code>POST /api/chat</code>
        <button type="button" disabled={!count && workspace === 'A'} onClick={() => {
          setTrace({ count: 0, last: '', hit: false, cached: new Set() });
          setWorkspace('A');
        }}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      <div className="micro-input">
        <q>What is a cache?</q>
        <label>Workspace
          <select value={workspace} onChange={event => setWorkspace(event.target.value)}>
            <option>A</option><option>B</option>
          </select>
        </label>
        <button type="button" className="button button-primary" onClick={() => setTrace({
          count: count + 1, last: workspace, hit: nextHit, cached: new Set(cached).add(workspace),
        })}>
          <Send size={15} />{nextHit ? 'Send again' : 'Send request'}
        </button>
      </div>
      <ol key={count} className="micro-route" data-route={!last ? 'idle' : hit ? 'hit' : 'miss'}>
        {stages.map(({ icon: Icon, name, miss, hit: reuse }, i) =>
          <li key={name} className={hit && name === 'Local model' ? 'bypassed' : ''}
            style={{ animationDelay: i * 150 + 'ms' }}>
            <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
            <strong>{name}</strong>
            <span>{last ? (hit && reuse) || miss : 'Ready'}</span>
          </li>
        )}
      </ol>
      <div className="micro-log" role="status" aria-atomic="true">
        {last ? <>
          <strong>Trace {String(count).padStart(2, '0')} · Workspace {last} · Cache {hit ? 'hit' : 'miss'}</strong>
          <p>{hit ? 'The model was skipped. The stored answer passed the output check again.' : 'The local model generated an answer. It passed the output check and was saved for this workspace.'}</p>
        </> : <p>Ready for the first request. This simulation stays in your browser.</p>}
      </div>
    </div>
    <p className="micro-note">The optional private cache is off by default. This example assumes it’s on for authenticated, non-streaming chat. Streaming requests bypass it.</p>
  </section>;
}

function LatencyChart() {
  const [selected, setSelected] = useState(0);
  const [milliseconds, setMilliseconds] = useState(true);
  const format = (ms: number) => milliseconds ? ms + ' ms' : (ms / 1000).toFixed(2) + ' s';
  return <section id="benchmark" className="micro-benchmark">
    <div>
      <span className="micro-label">02 / Reported benchmark</span>
      <h2>Five requests, timed.</h2>
      <p>On 5 February 2026, the test script sent “Test” five times to DeepSeek-R1-1.5B with a 30-token limit. Select a request to inspect its end-to-end latency.</p>
      <p className="micro-note">This earlier test included model warm-up and caching. It did not isolate the effect of the private cache shown above. Hardware and peak RAM were unreported.</p>
    </div>
    <div>
      <div className="micro-toolbar">
        <span>Response time</span>
        <div role="group" aria-label="Time unit">
          <button type="button" aria-pressed={!milliseconds} onClick={() => setMilliseconds(false)}>s</button>
          <button type="button" aria-pressed={milliseconds} onClick={() => setMilliseconds(true)}>ms</button>
        </div>
      </div>
      <div role="group" aria-label="Reported response time by request">
        {timings.map((ms, i) => <button key={i} type="button" className="micro-row"
          aria-pressed={selected === i} onClick={() => setSelected(i)}>
          <span>Run 0{i + 1}</span>
          <span className="micro-track" aria-hidden="true"><span style={{ width: (100 * ms / timings[0]) + '%' }} /></span>
          <strong>{i > 1 && '≈'}{format(ms)}</strong>
        </button>)}
      </div>
      <div className="micro-log" role="status" aria-atomic="true">
        <strong>Run 0{selected + 1} · {selected === 0 ? 'First request' : 'Repeated prompt'}</strong>
        <p>{selected === 0 ? 'The first response included loading the model into memory.' : 'The report attributes the shorter response to caching. These timings do not measure token generation speed.'}</p>
      </div>
      <div className="micro-links">
        <a href={benchmarkSource + 'docs/STRESS_TEST_RESULTS_2026-02-05.md'}>Test results <ArrowUpRight size={15} /></a>
        <a href={benchmarkSource + 'tests/stress-test-auth.ps1'}>Test script <ArrowUpRight size={15} /></a>
      </div>
    </div>
  </section>;
}

export default function MicroLLMStudy({ project, description }: { project: Project; description: string }) {
  return <main className="shell micro-study">
    <nav aria-label="Case study navigation">
      <a href="/#microllm"><ArrowLeft size={16} /> Portfolio</a>
      <a href={project.github}>View source <ArrowUpRight size={16} /></a>
    </nav>
    <article>
      <header>
        <div>
          <span className="micro-label">Private inference / Case study</span>
          <h1>MicroLLM-<wbr />PrivateStack</h1>
          <p>{description}</p>
          <div className="micro-links">
            <a href="#trace">Trace a request <ArrowDown size={15} /></a>
            <a href="#benchmark">Benchmark <ArrowDown size={15} /></a>
          </div>
        </div>
        <figure>
          <ProjectVideo project={project} />
          <figcaption>{project.walkthrough?.caption}</figcaption>
        </figure>
      </header>
      <RequestTrace />
      <LatencyChart />
    </article>
    <footer>
      <a href="/#contact">Contact {meta.name} <ArrowUpRight size={15} /></a>
      <a href="/#all-projects">All projects <ArrowUpRight size={15} /></a>
    </footer>
  </main>;
}
