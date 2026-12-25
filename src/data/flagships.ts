import { projects } from './portfolio';
import { findProjectPageById } from './projectPages';

export const flagships = [
  {
    id: 'balicall', anchor: 'balicall', label: 'BaliCall', field: 'Real-time speech',
    summary: 'I built live Indonesian transcription for our team’s video meeting app. Speaker labels help people check who agreed to do what, even when two people share a microphone.',
    tools: ['WebRTC', 'LiveKit', 'SEA-ASR-ID'],
  },
  {
    id: 'monitor-forecast-diagnose', anchor: 'theta-monitoring', label: 'THETA', suffix: ' Monitoring', field: 'Data center operations',
    summary: 'A server can still be overheating while its temperature is falling. During my internship I helped operators compare live readings with forecasts. The demo uses simulated data.',
    tools: ['FastAPI', 'LightGBM', 'PostgreSQL'],
  },
  {
    id: 'microllm', anchor: 'microllm', label: 'MicroLLM', field: 'Private inference',
    summary: 'When can a local model skip a second inference? I built an API that checks the cache before calling the model, validates requests and records an audit trail.',
    tools: ['Python', 'Ollama', 'Docker'],
  },
  {
    id: 'indogovrag', anchor: 'acuan', label: 'Acuan', field: 'Regulation search',
    summary: 'I built a search tool for Indonesian regulations. The demo ranks 148 passages from 20 documents and links each excerpt back to its source.',
    tools: ['BM25', 'Next.js', 'TypeScript'],
  },
  {
    id: 'transit-demand', anchor: 'transit-demand', label: 'Transit', suffix: ' Demand', field: 'Time-series forecasting',
    summary: 'I forecast hourly ridership across 428 subway stations in New York. For the next hour, my model cut mean absolute error by 40.7% compared with using the same hour last week.',
    tools: ['LightGBM', 'Optuna', 'MLflow'],
  },
].map(study => {
  const project = projects.find(item => item.id === study.id);
  const page = findProjectPageById(study.id);
  if (!project?.walkthrough || !page) throw new Error('Missing flagship film or case study for ' + study.id);
  return { ...study, project, path: page.path };
});
