// CV and portfolio milestones. A repository creation date is not an employment date.
export const milestones = [
  {
    id: 'independent', period: '2024 – present', title: 'Independent AI Engineer',
    context: 'Forecasting, retrieval and local inference',
    heading: 'Forecasting the next hour',
    body: 'I trained LightGBM to predict entries at 428 New York transit stations. Using the same hour last week as a baseline, I cut mean absolute error from 42.24 to 25.06 entries per station-hour.',
    image: '/projects/transit.webp',
    links: [
      { label: 'Transit case study', href: '/projects/transit-demand-forecasting/' },
      { label: 'Acuan', href: '/projects/acuan/' },
      { label: 'MicroLLM', href: '/projects/microllm/' },
    ],
  },
  {
    id: 'theta', period: 'Internship', title: 'THETA Monitoring',
    context: 'Data center operations',
    heading: 'Catching a server that is still too hot',
    body: 'I helped build a dashboard and diagnostic assistant for data center operators. We paired live CPU and GPU temperatures with short-term forecasts so operators could see when a cooling server was still above its limit. The public demo uses simulated readings.',
    image: '/projects/theta-monitoring.webp',
    links: [{ label: 'THETA case study', href: '/projects/theta-monitoring/' }],
  },
  {
    id: 'balicall', period: 'Team project', title: 'BaliCall',
    context: 'Live Indonesian transcription',
    heading: 'Keeping track of who said what',
    body: 'Our team built a video meeting platform. I worked on live Indonesian transcription, speaker labels and session recovery so participants could follow the conversation and check who agreed to each action.',
    image: '/projects/balicall.webp',
    links: [
      { label: 'BaliCall case study', href: '/projects/balicall/' },
      { label: 'Test results', href: '#impact/balicall' },
    ],
  },
  {
    id: 'research', period: '2021 – 2026', title: 'Bachelor of Informatics',
    context: 'Universitas Sanata Dharma, Yogyakarta',
    heading: 'Routing without a reliable connection',
    body: 'For my undergraduate research, I studied how a device chooses the next relay when there is no continuous path to the destination. I used Java and THE ONE simulator to test a Q-learning approach.',
    links: [
      { label: 'CARL-DTN', href: '#carl-dtn' },
      { label: 'Contact analysis', href: '#impact/carl-dtn' },
    ],
  },
  {
    id: 'coursework', period: '2022', title: 'Programming coursework',
    context: 'PHP coursework and lab exercises',
    heading: 'Early work on GitHub',
    body: 'I started with PHP assignments and lab exercises. Two of those early repositories are still public on GitHub.',
    links: [
      { label: 'UAS on GitHub', href: 'https://github.com/loxleyftsck/UAS' },
      { label: 'project on GitHub', href: 'https://github.com/loxleyftsck/project' },
    ],
  },
];
