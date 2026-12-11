export const siteOrigin = 'https://herald-samuel-ai-engineer.vercel.app';

export const projectPages = [
  {
    id: 'indogovrag',
    path: '/projects/acuan/',
    title: 'Acuan',
    description: 'An Indonesian regulation search demo that uses BM25 to surface passages and lets readers check the source documents.',
    sections: [
      { heading: 'Find the passage', body: 'Acuan searches a curated snapshot of 20 Indonesian regulations containing 148 passages. BM25 matches query terms to passages, and the interface links excerpts to the corresponding source.' },
      { heading: 'Check the source', body: 'Search for a topic such as Pembebasan cukai, read the returned excerpt, and open the source text. The demo shows extractive excerpts. OCR text has not been verified against official documents.' },
    ],
  },
  {
    id: 'transit-demand',
    path: '/projects/transit-demand-forecasting/',
    title: 'Transit Demand Forecasting',
    description: 'Hourly subway ridership forecasting across 428 stations, with separate one-hour and 24-hour evaluations against weekly baselines.',
    sections: [
      { heading: 'One-hour forecast', body: 'LightGBM produced a test MAE of 25.06 entries per station-hour against 42.24 for the last-week baseline, a 40.7% reduction. The result covers the full one-hour test set across 428 stations.' },
      { heading: 'Exploratory 24-hour benchmark', body: 'The separate 24-hour study compares five models. Chronos-2 recorded the lowest MAE at 32.78 entries per station-hour. This benchmark reused a previously examined test window.' },
    ],
  },
  {
    id: 'live-stt-lab',
    path: '/projects/live-stt-lab/',
    title: 'Live STT Lab',
    description: 'A speech-to-text workbench that compares two adapters in real time and scores saved transcripts using word and character error rates.',
    sections: [
      { heading: 'Compare live captions', body: 'Live A/B sends the same audio frames to both adapters. The interface shows interim and final captions, highlights differences, and reports first-caption and finalization timing as observed by the browser.' },
      { heading: 'Score saved transcripts', body: 'Saved A/B compares pasted transcripts with a reference and calculates word error rate (WER) and character error rate (CER). Use Play sample in the public demo to try browser-local simulated adapters without a microphone. Their timing values illustrate the interface.' },
    ],
  },
] as const;

export type ProjectPageData = (typeof projectPages)[number];

export const findProjectPage = (pathname: string) =>
  projectPages.find(page => page.path === pathname || page.path.slice(0, -1) === pathname);

export const findProjectPageById = (id: string) => projectPages.find(page => page.id === id);
