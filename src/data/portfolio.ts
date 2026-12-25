// ─── PROJECTS ───────────────────────────────────────────────────────────────
export type Category = 'rag' | 'agents' | 'ml' | 'web3' | 'infra' | 'web';

export interface Project {
  id: string;
  title: string;
  description: string;
  trackSummary?: string;
  tech: string[];
  category: Category[];
  github?: string;
  /** Label for a related repository when it is not the demo source. */
  githubLabel?: string;
  /** Live, clickable deployment. Only set when the URL actually resolves. */
  demo?: string;
  walkthrough?: {
    src: string;
    mobileSrc?: string;
    durationSeconds?: number;
    caption: string;
    poster?: string;
    portraitPoster?: string;
    withSound?: boolean;
    tour?: 'lunara' | 'equilibriumx' | 'balicall';
    aspectRatio?: string;
    tracks?: { src: string; lang: string; label: string; kind: 'captions' | 'subtitles' }[];
  };
  /** Project screenshot or clearly labeled explanatory diagram. */
  image?: { src: string; alt: string; caption?: string };
  gallery?: { src: string; alt: string; caption: string; label: string }[];
  /** Only set when there is a real measured number to report. */
  result?: string;
  featured?: boolean;
  caseStudy?: { problem: string; approach: string; contribution: string; outcome: string };
}

const thetaScreens = [
  {
    src: '/projects/monitoring-overview.png?v=2', label: 'Forecast',
    alt: 'THETA chart with measured CPU and GPU temperatures and dashed forecasts at one, five and fifteen minutes.',
    caption: 'The CPU reads 97°C. The dashed line estimates 79.7°C in 15 minutes. The current alert stays critical.',
  },
  {
    src: '/projects/monitoring-alerts.png?v=2', label: 'Alerts',
    alt: 'Two critical CPU temperature alerts and one warning with host names replaced by demo labels.',
    caption: 'Each alert pairs the observed temperature with the threshold it crossed.',
  },
  {
    src: '/projects/monitoring-diagnostic.png?v=2', label: 'Diagnosis',
    alt: 'Diagnostic report comparing temperatures and reporting coverage across anonymized racks.',
    caption: 'An operator asks which rack is hottest. The assistant compares averages, peaks and the number of hosts reporting.',
  },
  {
    src: '/projects/theta-public-demo.png', label: 'Demo',
    alt: 'ThetaLab public simulation with 24 nodes, one warning and a rising CPU temperature on DEMO-24.',
    caption: 'Choose “Temperatur meningkat” in the public demo to see a simulated CPU warning on DEMO-24.',
  },
  {
    src: '/projects/monitoring-assistant-live.png?v=2', label: 'Copilot',
    alt: 'Sample assistant response citing a CPU reading and the critical limit.',
    caption: 'The demo assistant cites the reading behind its recommendation to check cooling.',
  },
  {
    src: '/projects/monitoring-hosts.png?v=2', label: 'Racks',
    alt: 'Rack inventory with anonymized hosts, sensor readings and status indicators.',
    caption: 'Rack view groups hosts by cabinet and shows which devices have stopped reporting.',
  },
  {
    src: '/projects/monitoring-analytics-live.png?v=2', label: 'Analytics',
    alt: 'Host status distribution and rack temperature comparisons with locations hidden.',
    caption: 'The fleet summary separates missing readings from normal temperatures.',
  },
  {
    src: '/projects/monitoring-settings-live.png?v=2', label: 'Thresholds',
    alt: 'CPU and GPU warning and critical settings with a color-coded temperature gauge.',
    caption: 'A gauge previews how different thresholds classify a sample reading.',
  },
  {
    src: '/projects/monitoring-landing.png?v=2', label: 'Landing',
    alt: 'THETA Monitoring landing page showing a server aisle and the Monitor, Forecast, Diagnose headline.',
    caption: 'The landing page introduces the monitoring workflow with demo data.',
  },
];

export const projects: Project[] = [
  {
    id: 'balicall',
    title: 'BaliCall',
    description: 'Our team built a video meeting platform with screen sharing, recording and AI minutes. I worked on live Indonesian transcription and keeping each speaker’s words attached to the right person.',
    trackSummary: 'Contributed Indonesian live transcription, speaker labels and session recovery to our team’s video meeting platform.',
    tech: ['WebRTC', 'LiveKit', 'React', 'TypeScript', 'WebSockets', 'SEA-ASR-ID', 'Nemotron'],
    category: ['ml', 'web', 'infra'],
    github: 'https://github.com/raflishaista/balicall',
    githubLabel: 'Team repository',
    featured: true,
    image: {
      src: '/projects/balicall.webp',
      alt: 'BaliCall with four fictional members of a network team.',
    },
    walkthrough: {
      src: '/projects/balicall.mp4',
      durationSeconds: 48,
      mobileSrc: '/projects/balicall-web.mp4',
      aspectRatio: '16 / 9',
      tour: 'balicall',
      withSound: true,
      caption: 'A 48-second product film with music and sound effects. Dialogue appears as text. The interface is reconstructed and the meeting is fictional.',
      tracks: [
        { src: '/projects/balicall-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
        { src: '/projects/balicall-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
      ],
    },
    gallery: [
      { label: 'Room', src: '/projects/balicall-room.webp', alt: 'Four participants in a reconstructed BaliCall room with a recording indicator.', caption: 'Ayu, Bima, Nisa and Dani join the weekly network meeting.' },
      { label: 'Share', src: '/projects/balicall-share.webp', alt: 'Ayu shares an illustrative route map with a marker for Bandung.', caption: 'Ayu shares the proposed route while the team stays visible.' },
      { label: 'Speech', src: '/projects/balicall-transcript.webp', alt: 'Ayu suggests Bandung. Bima volunteers to send the schedule on Friday.', caption: 'The Indonesian transcript keeps the proposal and the commitment under separate names.' },
      { label: 'Minutes', src: '/projects/balicall-minutes.webp', alt: 'Sample minutes name Bima as the person sending the test schedule on Friday.', caption: 'The decision, owner and deadline appear together in the sample minutes.' },
    ],
    caseStudy: {
      problem: 'If two colleagues share a microphone, a transcript can capture the right words and still credit the wrong person.',
      approach: 'Our team connected video meetings, recordings, live transcription and AI minutes. Speakers can use their own microphones or share one.',
      contribution: 'I added an optional SEA-ASR-ID live mode, participant labels, optional Nemotron speaker separation and a 45-second window to resume a session.',
      outcome: 'When voices overlap or attribution is uncertain, the transcript can flag that uncertainty. People can review the recording before assigning a task.',
    },
  },
  {
    id: 'karsahire',
    title: 'KarsaHire',
    description: 'A local recruitment prototype that lets recruiters and hiring managers agree on criteria, inspect CV excerpts and prepare structured interviews. The demo uses a synthetic CV.',
    trackSummary: 'Built a local CV review tool that links job requirements to text evidence and helps interviewers follow up on gaps.',
    tech: ['Python', 'SQLite', 'JavaScript', 'Lexical retrieval', 'OCR'],
    category: ['web'],
    github: 'https://github.com/loxleyftsck/KarsaHire',
    featured: true,
    image: { src: '/projects/karsahire-wide.jpg', alt: 'KarsaHire flags cross-team collaboration as missing from a synthetic CV.' },
    walkthrough: {
      src: '/projects/karsahire.mp4',
      mobileSrc: '/projects/karsahire-web.mp4',
      portraitPoster: '/projects/karsahire-portrait.jpg',
      durationSeconds: 23,
      aspectRatio: '16 / 9',
      withSound: true,
      caption: 'In this 23-second film, a recruiter spots evidence of teamwork in a synthetic CV and saves a follow-up question.',
      tracks: [
        { src: '/projects/karsahire-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/karsahire-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
      ],
    },
    gallery: [
      { label: 'Review', src: '/projects/karsahire-desk.webp', alt: 'Four criteria matched. Cross-functional collaboration is marked as missing.', caption: 'Reviewers can inspect a CV excerpt against each of the five criteria.' },
      { label: 'Search', src: '/projects/karsahire-ask.webp', alt: 'The position search returns Python, FastAPI and PostgreSQL with their weights.', caption: 'A question about required skills retrieves passages from the approved job description.' },
      { label: 'Interview', src: '/projects/karsahire-star.webp', alt: 'A structured Python interview guide with follow-up questions and scoring guidance.', caption: 'The STAR guide breaks a project example into situation, task, action and result.' },
    ],
    caseStudy: {
      problem: 'A CV can describe a skill without using the exact words in the job description.',
      approach: 'Recruiters agree on criteria with the hiring manager, inspect the matched text and flag gaps for discussion.',
      contribution: 'I built the review workflow around a bilingual skills taxonomy, weighted lexical matching and a local SQLite audit trail.',
      outcome: 'In the synthetic example, four criteria match. A fifth needs a human reader to connect the candidate’s project description to teamwork.',
    },
  },
  {
    id: 'live-stt-lab',
    title: 'Live STT Lab',
    description:
      'A browser workbench for comparing speech-to-text adapters. Live A/B feeds the same audio to two adapters and shows captions side by side with timing measurements. Saved A/B highlights transcript differences and calculates word and character error rates against a reference.',
    trackSummary: "Built a workbench that compares live speech-to-text adapters and scores saved transcripts.",
    tech: ['React', 'TypeScript', 'Web Audio API', 'WebSockets'],
    category: ['ml', 'web'],
    demo: 'https://live-stt-lab-demo.loxley-capit-7259.chatgpt.site/?demo=1',
    github: 'https://github.com/loxleyftsck/live-stt-lab',
    image: {
      src: '/projects/live-stt-lab.png',
      alt: 'Live A/B workspace with two adapter transcripts, per-adapter latency, and highlighted differences.',
    },
    walkthrough: {
      src: '/projects/stt.mp4',
      poster: '/projects/stt.webp',
      caption: 'Listen for “desk” in the recording. Two simulated adapters transcribe the last word as “desk” and “deck”.',
      withSound: true,
      aspectRatio: '16 / 9',
      tracks: [
        { src: '/projects/stt-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/stt-id.vtt', lang: 'id', label: 'Indonesia', kind: 'subtitles' },
      ],
    },
    caseStudy: {
      problem: 'Transcription systems are hard to compare when they receive different audio or report timing in different ways.',
      approach: 'Feed matching audio frames to both adapters and show interim and final captions with browser-observed timing.',
      contribution: 'Built the Live A/B workbench and Saved A/B transcript comparison.',
      outcome: 'The public demo uses simulated adapters. Saved A/B computes WER and CER from the supplied reference transcript.',
    },
  },
  {
    id: 'captcha-kucing',
    title: 'CAPTCHA Kucing',
    description:
      'Can you prove you’re a cat? Pick one of four cats and pass six pixel-art challenges, from nudging a mug off a desk while your owner reads to chasing a laser. The whole game runs offline from a single HTML file.',
    trackSummary: 'Built a pixel-art game with six cat challenges and a downloadable certificate.',
    tech: ['JavaScript', 'HTML Canvas', 'Web Audio API'],
    category: ['web'],
    demo: 'https://loxleyftsck.github.io/captcha-kucing/',
    github: 'https://github.com/loxleyftsck/captcha-kucing',
    walkthrough: {
      src: '/projects/captcha-kucing.mp4',
      poster: '/projects/captcha-kucing.webp',
      aspectRatio: '16 / 9',
      withSound: true,
      caption: 'Watch Oyen sneak a mug off the desk and catch a laser dot in this animated trailer for challenges 1 and 5.',
      tracks: [
        { src: '/projects/captcha-kucing-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/captcha-kucing-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
      ],
    },
    image: {
      src: '/projects/captcha-kucing.png',
      alt: 'An orange pixel-art cat sits on a desk above four character choices in Klub Meong.',
    },
    gallery: [
      {
        src: '/projects/captcha-kucing.png',
        label: 'Choose a cat',
        alt: 'The character picker with Oyen Barbar selected next to Tuxedo Elegan, Calico Manja and Void Misterius.',
        caption: 'Each cat has its own expressions and meow. Play with a mouse, keyboard or touchscreen.',
      },
      {
        src: '/projects/captcha-kucing-mug.png',
        label: 'First challenge',
        alt: 'A cat and a mug on a desk below a view of the owner reading a book.',
        caption: 'Push the mug while the owner reads. Let go as soon as they look up.',
      },
    ],
  },
  {
    id: 'ai-signal-desk',
    title: 'AI Signal Desk',
    description:
      'SIGNAL/DESK helps AI developers explore open-source tools. Filter agent skills by task, check their environment requirements and follow source links. GitHub Radar and MCP Hub organize repositories and servers for further research.',
    tech: ['MCP', 'GitHub API'],
    category: ['web', 'agents'],
    demo: 'https://ai-signal-desk.loxleyherakd.chatgpt.site/',
    image: {
      src: '/projects/signal-desk.webp',
      alt: 'SIGNAL/DESK homepage with links to articles and GitHub repositories alongside a list of AI tools.',
    },
    walkthrough: {
      src: '/projects/ai-signal-desk.mp4',
      poster: '/projects/ai-signal-desk.webp',
      aspectRatio: '16 / 9',
      withSound: true,
      caption: 'Watch the Coding filter narrow six skills to one, then see what the PostgreSQL inspector needs to run.',
      tracks: [
        { src: '/projects/ai-signal-desk-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/ai-signal-desk-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
      ],
    },
    gallery: [
      {
        src: '/projects/signal-library.webp',
        label: 'Agent Skills',
        alt: 'The Agent Skills library with All Skills selected and six results across task categories.',
        caption: 'Search by keyword or use the category counts to see where to start.',
      },
      {
        src: '/projects/signal-coding.webp',
        label: 'Coding filter',
        alt: 'The Coding filter shows PostgreSQL Schema & Query Inspector with links to its source and Quick view.',
        caption: 'The result lists supported environments before you open the setup instructions.',
      },
    ],
  },
  {
    id: 'ritma',
    title: 'RITMA / LUNARA',
    description:
      'A local cycle and wellness tracker with an encrypted SQLite database. LUNARA brings mood, sleep and symptom logs into one dashboard and estimates the next period when enough history is available. Its optional Ollama integration matches questions to educational topics.',
    trackSummary: "Built a cycle and wellness tracker with encrypted local storage.",
    tech: ['JavaScript', 'Node.js', 'SQLite', 'Ollama'],
    category: ['web'],
    github: 'https://github.com/loxleyftsck/RITMA',
    image: {
      src: '/projects/ritma.webp',
      alt: 'LUNARA welcome screen with a pastel illustration of a woman holding the Lumi mascot.',
    },
    walkthrough: {
      src: '/projects/lunara.mp4',
      poster: '/projects/lunara.webp',
      aspectRatio: '16 / 9',
      withSound: true,
      tour: 'lunara',
      caption: 'The film combines app screens and animated illustrations using sample data.',
      tracks: [
        { src: '/projects/lunara-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/lunara-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
      ],
    },
  },
  {
    id: 'monitor-forecast-diagnose',
    title: 'THETA Monitoring',
    trackSummary: 'Worked on a data center dashboard and diagnostic assistant during my internship. The demo uses simulated server readings.',
    demo: 'https://thetamontioringdemo.vercel.app/',
    featured: true,
    description: 'A data center monitoring system I worked on during my internship. Operators can compare live readings with temperature forecasts, investigate alerts and ask an AI assistant about server health. The public demo uses simulated readings and rule-based replies.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLite', 'LightGBM', 'Chart.js'],
    category: ['ml', 'infra', 'agents'],
    image: thetaScreens[0],
    gallery: thetaScreens,
    walkthrough: {
      src: '/projects/theta-monitoring.mp4',
      poster: '/projects/theta-monitoring.webp',
      caption: 'The CPU is at 97°C. A forecast of 79.7°C in 15 minutes doesn’t clear the critical alert.',
      withSound: true,
      aspectRatio: '16 / 9',
    },
    caseStudy: {
      problem: 'A high CPU reading, a predicted spike and a missing sensor report call for different responses.',
      approach: 'Our team combined host telemetry, threshold alerts and short-term forecasts with an assistant that checks available sensor evidence.',
      contribution: 'I worked on the dashboard, status consistency across views, diagnostic assistant responses, testing and technical documentation.',
      outcome: 'Operators can trace an alert to the reading that triggered it and compare affected hosts across racks. These screenshots use demo data or masked identifiers.',
    },
  },
  {
    id: 'time-series-forecasting-dashboard',
    title: 'Time-Series Forecasting Dashboard',
    trackSummary: 'Trained stock forecasting models and helped build a dashboard that compares their predictions with observed prices.',
    description:
      'A collaborative forecasting application for exploring historical data, comparing model predictions, and working with uploaded datasets. I selected and trained stock forecasting models and contributed to the dashboard, API, and chatbot integration.',
    tech: ['Python', 'Next.js', 'FastAPI', 'React', 'Recharts'],
    category: ['ml', 'web'],
    image: {
      src: '/projects/forecasting-dashboard.jpg',
      alt: 'Stock forecasting dashboard showing model selection, forecast metrics, and a chart of actual and predicted prices.',
      caption: 'Stock forecasting dashboard showing model selection and historical predictions.',
    },
    walkthrough: {
      src: '/projects/forecasting-film.mp4',
      poster: '/projects/forecasting-film.webp',
      caption: 'TiRex-2 had the lowest RMSE among five models in this BBCA.JK backtest. The film also shows a rainfall forecast for Jakarta. The chart is reconstructed from dashboard screenshots.',
      withSound: true,
      aspectRatio: '16 / 9',
    },
    gallery: [
      { src: '/projects/forecasting-dashboard.jpg', label: 'Stocks', alt: 'Stock forecasting dashboard with model selection and a chart of actual and predicted prices.', caption: 'Explore historical stock data and forecasts by model.' },
      { src: '/projects/forecasting-home.jpg', label: 'Home', alt: 'Forecasting application home page.', caption: 'The application home page introduces its forecasting tools.' },
      { src: '/projects/forecasting-rainfall.jpg', label: 'Rainfall', alt: 'Rainfall forecasting dashboard.', caption: 'A second dashboard presents rainfall forecasts.' },
      { src: '/projects/forecasting-comparison.jpg', label: 'Model comparison', alt: 'Forecasting model comparison screen.', caption: 'Compare forecasting model results and evaluation metrics.' },
    ],
    caseStudy: {
      problem: 'Historical data, forecasts, and model evaluations need a clear place to be explored and compared.',
      approach: 'The team built a Next.js and FastAPI application that presents forecasting results and supports uploaded CSV datasets and a conversational interface.',
      contribution: 'I selected and trained models for stock forecasting, contributed to the frontend and API migration, improved dashboard interactions and chat streaming, and integrated uploaded datasets into the chatbot workflow.',
      outcome: 'The application brings forecasting views, model comparisons, user-provided datasets, and chat into one interface.',
    },
  },
  {
    id: 'fotorame',
    title: 'FotoRame',
    description:
      'A browser photobooth for up to six people in different places. Friends join by link or code, pick a frame and pose together on a shared countdown. No account or app download required.',
    tech: [],
    category: ['web'],
    walkthrough: {
      src: '/projects/fotorame.mp4',
      poster: '/projects/foto-poster.webp',
      withSound: true,
      aspectRatio: '16 / 9',
      caption: 'Four friends, three poses and a Jakarta–Jogja photostrip. This 15-second animation uses sample photos from FotoRame.',
      tracks: [{ src: '/projects/fotorame-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' }],
    },
    demo: 'https://fotorame-room.loxleyherakd.chatgpt.site/',
    image: {
      src: '/projects/fotorame.webp',
      alt: 'FotoRame homepage with two Digital Nostalgia photostrips and buttons to create or join a room.',
    },
    gallery: [
      {
        src: '/projects/foto-gallery.webp', label: 'Frames',
        alt: 'Frame gallery with photostrip previews including Digital Nostalgia, Jakarta–Jogja and Pixel Sky.',
        caption: 'Preview 17 designs before the session. You can still change the frame inside the room.',
      },
      {
        src: '/projects/foto-room.webp', label: 'Create',
        alt: 'Room setup with four people and three poses selected.',
        caption: 'Set the group size from one to six and choose two, three or four poses per strip.',
      },
      {
        src: '/projects/foto-join.webp', label: 'Join',
        alt: 'Invitation form with fields for a room code or link and a nickname.',
        caption: 'Enter an eight-character room code or paste an invitation link, then choose a nickname.',
      },
    ],
  },
  {
    id: 'adaptive-cdss',
    title: 'Adaptive CDSS',
    description:
      'A prescription review simulation that pairs Q-learning with explicit rules. It tests when those rules should override the model if parts of the record are missing.',
    trackSummary: "Evaluated a decision-support policy for incomplete patient records.",
    tech: ['Python', 'PyTorch', 'MLflow', 'DVC', 'Docker'],
    result: '2 severe risks missed in 1,000 simulated episodes',
    category: ['ml', 'agents'],
    github: 'https://github.com/loxleyftsck/adaptive-cdss-under-uncertainty',
    image: {
      src: '/projects/cdss-poster.webp',
      alt: 'Adaptive CDSS film poster with a blue and white capsule.',
    },
    walkthrough: {
      src: '/projects/cdss.mp4',
      withSound: true,
      aspectRatio: '16 / 9',
      caption: 'In this 15-second illustration, a rule changes the model’s approval to a warning. The example is fictional and the results come from a simulation.',
      tracks: [
        { src: '/projects/cdss-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
        { src: '/projects/cdss-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
      ],
    },
    gallery: [
      {
        src: '/projects/cdss-mask.webp', label: 'Missing data',
        alt: 'Four of ten rows are hidden in an illustration of incomplete records.',
        caption: 'Each condition has a 40% chance of being hidden. The number missing varies from record to record.',
      },
      {
        src: '/projects/cdss-veto.webp', label: 'Veto',
        alt: 'The visible risk score is 5. APPROVE is crossed out and replaced with WARN.',
        caption: 'At scores from 3 to 7, the rule overrides an approval. Here the score is 5.',
      },
      {
        src: '/projects/cdss-results.webp', label: 'Results',
        alt: 'Two highlighted dots in a grid of 1,000 represent severe risks missed in the simulation.',
        caption: 'The project reports two missed severe risks across 1,000 episodes. The positions of the dots are illustrative.',
      },
    ],
    featured: true,
  },
  {
    id: 'equilibriumx',
    title: 'EquilibriumX',
    description:
      'A supplier and a retailer take turns naming a price. Replay each offer to see when a deal becomes profitable for both agents.',
    trackSummary: 'Built a two-agent bargaining simulator with a replay of each offer.',
    tech: ['Python', 'Reinforcement Learning', 'LLM', 'MLflow', 'Docker'],
    result: 'Demo run · 4 offers · $6,606.70 accepted',
    category: ['agents', 'ml'],
    github: 'https://github.com/loxleyftsck/EquilibriumX-Multi-Agent-Negotiation-Sandbox',
    image: {
      src: '/projects/equilibriumx.webp',
      alt: 'Lime and violet rings represent the supplier and retailer in EquilibriumX.',
    },
    walkthrough: {
      src: '/projects/equilibriumx.mp4',
      mobileSrc: '/projects/equilibriumx-web.mp4',
      aspectRatio: '16 / 9',
      withSound: true,
      tour: 'equilibriumx',
      caption: 'Select a price to replay that offer. The film rounds prices to the nearest dollar.',
      tracks: [
        { src: '/projects/equilibriumx-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
        { src: '/projects/equilibriumx-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
      ],
    },
    featured: true,
  },
  {
    id: 'luminawall',
    title: 'LuminaWall',
    description:
      'A browser-based wallpaper studio with procedural styles, curated palettes, and previews for phones, tablets, and desktops. Canvas rendering runs in a Web Worker, with PNG exports up to 8K and no image uploads.',
    trackSummary: "Built a browser studio for generating and exporting device wallpapers.",
    tech: ['Next.js 15', 'TypeScript', 'Canvas API', 'Web Workers', 'Tailwind v4'],
    category: ['web'],
    github: 'https://github.com/loxleyftsck/LuminaWall',
    walkthrough: {
      src: '/projects/lumina.mp4',
      poster: '/projects/lumina-poster.webp',
      withSound: true,
      aspectRatio: '16 / 9',
      caption: 'Watch six layers form a forest and a million points trace a curve. This 15-second film uses LuminaWall’s renderer and a simplified interface.',
      tracks: [
        { src: '/projects/lumina-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
        { src: '/projects/lumina-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
      ],
    },
    demo: 'https://lumina-wall-jet.vercel.app',
    image: {
      src: '/projects/luminawall-studio.webp',
      alt: 'LuminaWall wallpaper studio showing a Misty Pine Forest wallpaper in a desktop monitor preview, with style and palette controls and PNG export',
    },
    gallery: [
      {
        src: '/projects/luminawall-studio.webp', label: 'Studio',
        alt: 'A pale sun above layers of green pines on a monitor next to the style and palette controls.',
        caption: 'Preview the composition on a device, then export just the wallpaper as a PNG.',
      },
      {
        src: '/projects/lumina-attractor.webp', label: 'Attractor',
        alt: 'A pale looping de Jong attractor on black beside four sliders and a point count of one million.',
        caption: 'Move one of four sliders to change the paths traced by a million points.',
      },
      {
        src: '/projects/lumina-lsystem.webp', label: 'L-System',
        alt: 'A branching white plant on a dark background with controls for detail, angle and zoom.',
        caption: 'Five rounds of branching at 25 degrees produce a plant with 1,488 line segments.',
      },
    ],
    featured: true,
  },
  {
    id: 'microllm',
    title: 'MicroLLM-PrivateStack',
    description:
      'A local LLM serving stack with an API layer, inference optimizations, caching, input validation, and audit logging. Memory use and security coverage depend on the deployment configuration.',
    trackSummary: "Built a local LLM serving stack with caching, validation, and audit logging.",
    tech: ['Python', 'FastAPI', 'Ollama', 'Docker', 'React'],
    category: ['rag', 'infra'],
    github: 'https://github.com/loxleyftsck/MicroLLM-PrivateStack',
    walkthrough: {
      src: '/projects/microllm.mp4',
      poster: '/projects/microllm.webp',
      caption: 'Simulated non-streaming chat with private caching on. Orange follows the first request. Blue shows an exact match that skips inference and still passes through the output check.',
      withSound: true,
      aspectRatio: '16 / 9',
    },
    image: {
      src: '/projects/microllm-flow.svg',
      alt: 'Simplified MicroLLM diagram showing a request through an API layer, cache and local inference to a response, with audit logging. Configuration may vary.',
    },
  },
  {
    id: 'indogovrag',
    title: 'Acuan (formerly IndoGovRAG)',
    description:
      'The latest evolution of IndoGovRAG: Indonesian regulation research with traceable source excerpts. This standalone portfolio demo uses BM25, curated synonyms, and extractive summaries over a bundled corpus; it does not run the full RAG or LLM pipeline.',
    trackSummary: "Built a regulation search workflow that grew into the Acuan demo.",
    tech: ['Next.js', 'TypeScript', 'BM25', 'Vercel'],
    category: ['rag', 'web'],
    github: 'https://github.com/loxleyftsck/IndoGovRAG',
    githubLabel: 'IndoGovRAG source',
    walkthrough: {
      src: '/projects/acuan.mp4',
      poster: '/projects/acuan.webp',
      caption: 'Follow a search for “Pembebasan cukai” to the highlighted passage in PMK 34 Tahun 2026.',
      withSound: true,
      aspectRatio: '16 / 9',
    },
    demo: 'https://acuan-portfolio-demo.vercel.app/',
    image: {
      src: '/projects/acuan-demo.webp',
      alt: 'Acuan portfolio demo homepage with Indonesian regulation search, example queries, and an explicit notice that summaries are extractive without AI generation',
    },
  },
  {
    id: 'careeros',
    title: 'CareerOS',
    description: 'CareerOS helps job seekers compare openings against their CV, see which skills matched and practise interview questions about gaps in their profile.',
    trackSummary: "Built agents for job matching, CV tailoring, and interview practice.",
    tech: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'React'],
    category: ['agents', 'rag'],
    github: 'https://github.com/loxleyftsck/CareerOS',
    featured: true,
    image: { src: '/projects/careeros-wide.jpg', alt: 'CareerOS Job Radar highlights a role with an 86% profile match.' },
    walkthrough: {
      src: '/projects/careeros.mp4',
      mobileSrc: '/projects/careeros-web.mp4',
      portraitPoster: '/projects/careeros-portrait.jpg',
      durationSeconds: 26,
      aspectRatio: '16 / 9',
      withSound: true,
      caption: 'Follow a backend developer from Job Radar to a Docker interview question in 26 seconds. The film uses illustrated screens and sample data.',
      tracks: [
        { src: '/projects/careeros-en.vtt', lang: 'en', label: 'English', kind: 'captions' },
        { src: '/projects/careeros-id.vtt', lang: 'id', label: 'Indonesia', kind: 'captions' },
      ],
    },
    gallery: [
      { label: 'Radar', src: '/projects/careeros-radar.webp', alt: 'Job Radar ranks Backend Engineer at 86%, Data Engineer at 72% and Cloud Engineer at 64%.', caption: 'Of the three sample roles, the backend position in Bandung fits this profile best.' },
      { label: 'Match', src: '/projects/careeros-match.webp', alt: 'The match breakdown highlights Python and FastAPI as matches and Docker as a gap.', caption: 'The CV mentions Python and FastAPI. Docker is the skill to check next.' },
      { label: 'Coach', src: '/projects/careeros-coach.webp', alt: 'Interview Coach asks in Indonesian how to package a Python API with Docker.', caption: 'The practice prompt asks the developer to explain the base image, dependencies and startup command.' },
    ],
    caseStudy: {
      problem: 'A match score can help someone shortlist roles but leaves them wondering what to prepare.',
      approach: 'Job Radar breaks down each match and Interview Coach uses the missing skills to suggest practice questions.',
      contribution: 'I connected the job scoring workflow to a coaching session for the selected role.',
      outcome: 'In this example, a missing mention of Docker leads to a concrete exercise in packaging a Python API.',
    },
  },
  {
    id: 'stockflowml',
    title: 'StockFlowML',
    description:
      'Next-day trend prediction on Indonesian exchange data, with DVC-versioned data, model evaluation, and a scheduled GitHub Actions retraining workflow. The most recent workflow runs failed during job setup and need investigation.',
    trackSummary: "Built a stock trend prediction pipeline with versioned data and model evaluation.",
    tech: ['Python', 'DVC', 'MLflow', 'GitHub Actions', 'Docker'],
    result: 'Scheduled retraining configured; latest recorded runs failed during setup (June 2026)',
    category: ['ml', 'infra'],
    github: 'https://github.com/loxleyftsck/StockFlowML',
    image: {
      src: '/projects/stockflowml.jpg',
      alt: 'Pipeline diagram: data ingestion from Yahoo Finance through feature engineering, model training, evaluation and reporting, with DVC versioning and weekly retraining on GitHub Actions',
    },
  },
  {
    id: 'nexscan',
    title: 'NexScan',
    description:
      'Port scanner in Go, goroutine pool with backpressure, protocol probes for SSH/HTTP/FTP/MySQL/Redis/RDP, TTL-based OS guessing, and a gRPC bridge so you can bolt on Python analysis plugins.',
    trackSummary: "Built NexScan, a Go-based network diagnostics project in the HackClaw repository.",
    tech: ['Go', 'gRPC', 'Python', 'Concurrency'],
    result: 'Embedded CVE database covering 9 services, 4 evasion levels',
    category: ['infra'],
    github: 'https://github.com/loxleyftsck/HackClaw',
    githubLabel: 'HackClaw source',
  },
  {
    id: 'transit-demand',
    title: 'Transit Demand Forecasting',
    description:
      'Hourly ridership per station on real MTA data. Most of the work was the unglamorous part, profiling and cleaning ~7.5 GB before LightGBM saw any of it, then Optuna tuning tracked in MLflow.',
    trackSummary: "Built a reproducible subway ridership forecasting pipeline using hourly MTA data.",
    tech: ['Python', 'LightGBM', 'Optuna', 'MLflow', 'Pandas'],
    result: 'One-hour test MAE: 25.06 LightGBM vs 42.24 last-week baseline',
    category: ['ml'],
    github: 'https://github.com/loxleyftsck/transit-demand-forecasting',
    walkthrough: {
      src: '/projects/transit.mp4',
      poster: '/projects/transit.webp',
      caption: 'At 5 pm on April 17, 2024, LightGBM predicted 14,439 entries at Times Sq–42 St. The station recorded 16,019.',
      withSound: true,
      aspectRatio: '16 / 9',
    },
    demo: 'https://transit-demand-forecasting-portfoli.vercel.app',
    image: {
      src: '/projects/transit-pred.jpg',
      alt: 'Test-set plot for Times Sq-42 St: actual hourly entries against tuned LightGBM predictions and a last-week naive baseline, March to May 2024',
      caption: 'The chart shows Times Sq–42 St from March to May 2024. The MAE below covers the full test set, not just this station.',
    },
  },
  {
    id: 'rl-minigrid',
    title: 'Partial-Observability RL',
    description:
      'Four RL paradigms, PPO, recurrent LSTM policies, curriculum learning and GAIL, trained on partially observed MiniGrid, with the debugging process written down rather than tidied away.',
    trackSummary: "Compared reinforcement learning methods in partially observable environments.",
    tech: ['Python', 'PyTorch', 'PPO', 'GAIL', 'MiniGrid'],
    category: ['ml'],
    github: 'https://github.com/loxleyftsck/partial-observability-rl-minigrid',
  },
  {
    id: 'carl-dtn',
    title: 'CARL-DTN',
    description:
      'Undergraduate research on routing in delay-tolerant networks, where nodes are rarely connected and there is no end-to-end path. Q-learning picks relays from multi-dimensional context, with adaptive copy control.',
    trackSummary: "Studied delay-tolerant routing with Q-learning in THE ONE simulator.",
    tech: ['Java', 'THE ONE Simulator', 'Q-Learning'],
    category: ['ml'],
    github: 'https://github.com/loxleyftsck/Routing-Berbasis-Sadar-Konteks',
  },
  {
    id: 'bnb-staking',
    title: 'BNB Staking DApp',
    description:
      'BEP-20 token with staking on BNB Smart Chain testnet, Solidity contracts, Hardhat deploy scripts and test suite, plus a minimal Next.js frontend for wallet connect, transfer and stake.',
    trackSummary: "Built a testnet staking contract and frontend.",
    tech: ['Solidity', 'Hardhat', 'Next.js', 'BNB Chain'],
    category: ['web3'],
    github: 'https://github.com/loxleyftsck/bnb-staking-dapp',
  },
  {
    id: 'caiss',
    title: 'CAISS',
    description:
      'Desktop scraper that learns a per-domain request rhythm instead of hammering a fixed rate. XGBoost policy engine drives the throttle; ships as a cross-platform Electron app.',
    trackSummary: "Built a desktop application with a learned request scheduling policy.",
    tech: ['Python', 'XGBoost', 'Electron', 'FastAPI', 'Docker'],
    category: ['ml', 'infra'],
    github: 'https://github.com/loxleyftsck/CAISS-Context-Aware-Intelligent-Scraping-System-',
  },
  {
    id: 'bonku',
    title: 'BONKU',
    description:
      'Personal finance app aimed at Indonesian users, transactions, dashboard, bite-sized financial literacy lessons, and AI summaries. Built deliberately on free tiers end to end.',
    trackSummary: "Built a personal finance app for budgeting and financial literacy.",
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Vercel', 'Tailwind'],
    category: ['web'],
    github: 'https://github.com/loxleyftsck/BONKU',
  },
];

// ─── PROJECT FILTERS ─────────────────────────────────────────────────────────
// Derived from `projects`, so a filter can never point at an empty result.
export const filters: { label: string; value: 'all' | Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'RAG', value: 'rag' },
  { label: 'Agents', value: 'agents' },
  { label: 'ML / RL', value: 'ml' },
  { label: 'Infra', value: 'infra' },
  { label: 'Web', value: 'web' },
  { label: 'Web3', value: 'web3' },
].filter(
  f => f.value === 'all' || projects.some(p => p.category.includes(f.value as Category)),
) as { label: string; value: 'all' | Category }[];

// ─── SKILLS ─────────────────────────────────────────────────────────────────
export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'AI / ML',
    skills: ['LangChain', 'FAISS', 'Ollama', 'PyTorch', 'LightGBM', 'XGBoost', 'Q-Learning', 'PPO'],
  },
  {
    label: 'Backend',
    skills: ['Python', 'FastAPI', 'Go', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    label: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'MLOps',
    skills: ['MLflow', 'DVC', 'Docker', 'GitHub Actions', 'Optuna'],
  },
  {
    label: 'Data / Research',
    skills: ['Pandas', 'NumPy', 'NetworkX', 'Jupyter', 'THE ONE Simulator'],
  },
  {
    label: 'Other',
    skills: ['Java', 'Solidity', 'Hardhat', 'Electron', 'Supabase'],
  },
];

// ─── JOURNEY ─────────────────────────────────────────────────────────────────
export interface Experience {
  year: string;
  title: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    year: '2022',
    title: 'Coursework',
    description:
      'First commits. PHP assignments and lab exercises, the ordinary starting point, kept public rather than quietly deleted.',
  },
  {
    year: '2025',
    title: 'Research, then everything else',
    description:
      'Context-aware DTN routing in Java on THE ONE simulator became the thread I pulled hardest. Alongside it: first ML notebooks, LSTM tuning, and a Solidity staking contract on BNB testnet out of curiosity.',
  },
  {
    year: '2026',
    title: 'AI systems',
    description:
      'Shifted from experiments to systems that hold together, RAG pipelines, multi-agent negotiation, MLOps with DVC and MLflow, and a Go network scanner.',
  },
];

// ─── SOCIAL / CONTACT ────────────────────────────────────────────────────────
export const social = {
  github: 'https://github.com/loxleyftsck',
  linkedin: 'https://www.linkedin.com/in/herald-ginting',
  email: 'heraldmsamueltheo@gmail.com',
};

export const meta = {
  name: 'Herald Samuel Ginting',
  fullName: 'Herald Michain Samuel Theo Ginting',
  title: 'AI Engineer',
  tagline:
    'I build retrieval and multi-agent systems, and the MLOps plumbing that keeps them reproducible. Explore the projects and live demos below.',
  location: 'Jakarta, Indonesia',
  available: true,
};
