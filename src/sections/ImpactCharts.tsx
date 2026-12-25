import { useState, type ReactNode } from 'react';
import { encounters, forecast, tests, timings } from '../data/impact';

const numbers = new Intl.NumberFormat('en-US');
const line = (values: number[]) => values.map((v, i) => i + ',' + (80 - v)).join(' ');

interface PlotProps {
  count: number;
  selected: number;
  setSelected: (index: number) => void;
  label: string;
  reading: string;
  maximum: number;
  ticks: number[];
  tickLabel: (index: number) => string;
  bars?: boolean;
  children: ReactNode;
}

// The native range exposes the exact readings to keyboard and screen reader users.
// Bars occupy bins while the line chart starts and ends on the outer ticks.
function Plot({ count, selected, setSelected, label, reading, maximum, ticks, tickLabel, bars, children }: PlotProps) {
  return <div className="impact-plot">
    {[0, 1, 2, 3, 4].map(i =>
      <span aria-hidden="true" className="impact-gridline" key={i} style={{ bottom: i * 25 + '%' }}>
        <span>{numbers.format(i * maximum / 4)}</span>
      </span>)}
    {children}
    {ticks.map(tick => <span key={tick} className="impact-tick" aria-hidden="true"
      style={{ left: ((tick + (bars ? .5 : 0)) / (bars ? count : count - 1)) * 100 + '%' }}>
      {tickLabel(tick)}
    </span>)}
    <input type="range" min={0} max={count - 1} step={1} value={selected}
      aria-label={label} aria-valuetext={reading}
      onChange={event => setSelected(event.target.valueAsNumber)}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse' || event.buttons) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        setSelected(Math.max(0, Math.min(count - 1, bars ? Math.floor(x * count) : Math.round(x * (count - 1)))));
      }} />
  </div>;
}

export function ForecastChart({ data }: { data: string }) {
  const [point, select] = useState(15);
  const model = forecast.model[point].toFixed(2);
  const weekly = forecast.weekly[point].toFixed(2);
  const last = forecast.model.length - 1;
  return <figure className="impact-figure">
    <figcaption>
      <span>Mean absolute error by forecast hour</span>
      <a href={data} target="_blank" rel="noopener noreferrer">Hourly CSV</a>
    </figcaption>
    <div className="impact-readings" aria-hidden="true">
      <b>+{point + 1}h</b>
      <span className="impact-series">Chronos-2 <strong>{model}</strong></span>
      <span className="impact-series weekly">Last week <strong>{weekly}</strong></span>
    </div>
    <Plot count={last + 1} selected={point} setSelected={select}
      label="Forecast horizon in hours" maximum={80} ticks={[0, 5, 11, 17, 23]} tickLabel={i => i + 1 + 'h'}
      reading={`${point + 1} hours ahead, Chronos-2 error ${model}, last week error ${weekly} entries per station-hour`}>
      <svg className="impact-trace" viewBox={`0 0 ${last} 80`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="impact-fill" x2="0" y2="1">
            <stop stopColor="var(--accent)" stopOpacity=".32" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,80 ${line(forecast.model)} ${last},80`} fill="url(#impact-fill)" />
        <polyline points={line(forecast.weekly)} stroke="var(--muted)" strokeWidth="2" strokeDasharray="5 5" />
        <polyline points={line(forecast.model)} stroke="var(--accent)" strokeWidth="3" />
      </svg>
      <span aria-hidden="true" className="impact-marker" style={{ left: point / last * 100 + '%' }}>
        <i style={{ bottom: forecast.weekly[point] / 80 * 100 + '%' }} />
        <i style={{ bottom: forecast.model[point] / 80 * 100 + '%' }} />
      </span>
    </Plot>
  </figure>;
}

export function EncounterChart() {
  const [node, select] = useState(encounters.indexOf(Math.max(...encounters)));
  const count = numbers.format(encounters[node]);
  return <figure className="impact-figure">
    <figcaption>Encounters by node ID</figcaption>
    <div className="impact-readings" aria-hidden="true"><b>Node {node}</b><span>{count} encounters</span></div>
    <Plot count={encounters.length} selected={node} setSelected={select} label="Device in the contact trace"
      reading={`Node ${node}, ${count} encounters`} maximum={2000} ticks={[0, 10, 20, 30, 40]} tickLabel={String} bars>
      <div className="impact-bars" aria-hidden="true">
        {encounters.map((n, i) => <i key={i} data-selected={i === node}
          style={{ height: n / 2000 * 100 + '%', animationDelay: i * 9 + 'ms' }} />)}
      </div>
    </Plot>
  </figure>;
}

export function TimingChart() {
  return <figure className="impact-figure">
    <figcaption>Response time in milliseconds</figcaption>
    <ol className="impact-timings">
      {timings.map((ms, index) => <li key={index}>
        <span>Run {index + 1}</span>
        <div><i style={{ width: ms / timings[0] * 100 + '%', animationDelay: index * 70 + 'ms' }} /></div>
        <strong>{index > 1 && '≈'}{numbers.format(ms)} ms</strong>
      </li>)}
    </ol>
  </figure>;
}

export function TestChart() {
  return <figure className="impact-figure">
    <figcaption>One square per passing test</figcaption>
    <div className="impact-readings">
      <span className="impact-series">Frontend <strong>{tests.client}</strong></span>
      <span className="impact-series server">Backend <strong>{tests.server}</strong></span>
    </div>
    <div className="impact-matrix" aria-hidden="true">
      {Array.from({ length: tests.client + tests.server }, (_, i) =>
        <i key={i} data-server={i >= tests.client} style={{ animationDelay: i * 4 + 'ms' }} />)}
    </div>
  </figure>;
}
