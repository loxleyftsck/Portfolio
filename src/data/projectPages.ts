export const siteOrigin = 'https://herald-samuel-ai-engineer.vercel.app';
export const benchmarkSource = 'https://github.com/loxleyftsck/MicroLLM-PrivateStack/blob/d288017081600a217b8c722e10c17bc558cd1438/';

export const projectPages = [
  {
    id: 'careeros',
    path: '/projects/careeros/',
    title: 'CareerOS',
    description: 'A backend role scores 86% against a sample CV. See how CareerOS turns one missing skill into a Docker interview exercise.',
    sections: [
      {
        heading: 'Which role should I look at first?',
        body: 'I built Job Radar to compare openings against a job seeker’s profile. In this example the backend role in Bandung ranks ahead of data and cloud engineering. The 86% score describes how closely the profile matches the posting. It does not predict whether the applicant will get an interview.',
        screen: 'Radar',
      },
      {
        heading: 'What did the CV leave out?',
        body: 'The breakdown covers skills, experience, location and growth. Here, Python and FastAPI match the role, but the CV never mentions Docker. The applicant might have used it on a previous project, so the first step is to check what they can already explain.',
        screen: 'Match',
      },
      {
        heading: 'How would you package a Python API with Docker?',
        body: 'Interview Coach builds practice questions around gaps for the selected job. For this question, the applicant can walk through choosing a base image, installing dependencies and starting the API. They can then mark the exercise as practised.',
        screen: 'Coach',
      },
    ],
  },
  {
    id: 'karsahire',
    path: '/projects/karsahire/',
    title: 'KarsaHire',
    description: 'What did an 88/100 score miss? Follow a synthetic CV from a keyword match to a question a recruiter can ask in an interview.',
    sections: [
      {
        heading: 'How the score reached 88',
        body: 'The recruiter and hiring manager agreed on three required skills worth two points each. Python, FastAPI and PostgreSQL all matched. Docker added one point. Cross-functional collaboration earned none. Seven out of eight weighted points gives 87.5%, rounded to 88 on screen. This measures text coverage. It cannot establish how well someone would perform on the job.',
        screen: 'Review',
      },
      {
        heading: 'Where the matcher fell short',
        body: 'The synthetic CV says, “Worked across product, data, and infrastructure teams to launch customer-facing APIs.” The lexical matcher missed that passage for cross-functional collaboration. Reviewers can check the source CV and search the approved role criteria before deciding what to ask.',
        screen: 'Search',
      },
      {
        heading: 'A question for the interview',
        body: 'What did you personally do to coordinate the API launch with the product and data teams? A structured interview gives the applicant a chance to explain the work. The reviewer records the decision and the reasoning. The prototype runs locally and the screenshots use test data.',
        screen: 'Interview',
      },
    ],
  },
  {
    id: 'balicall',
    path: '/projects/balicall/',
    title: 'BaliCall',
    description: 'Our team built a video meeting platform with Indonesian transcription and AI minutes. Follow one decision from a shared map to a task with an owner and a deadline.',
    sections: [
      {
        heading: 'A decision and a promise',
        body: 'Ayu wants to start network testing in Bandung. Bima offers to send the schedule on Friday. Keeping those two turns separate matters when someone reads the minutes later.',
        screen: 'Share',
      },
      {
        heading: 'How I handled shared microphones',
        body: 'I added live Indonesian transcription using SEA-ASR-ID. With separate microphones, the application can use the signed-in participant’s name. For a shared microphone, optional Nemotron diarization separates voices into speaker turns. People can name the speakers manually. Unclear or overlapping speech can stay unassigned.',
        screen: 'Speech',
      },
      {
        heading: 'From transcript to follow-up',
        body: 'The team built recording and AI meeting notes into the same workflow. In this example, Bandung is the decision, Bima owns the schedule and Friday is the deadline. The recording gives the team a way to check the draft before acting on it.',
        screen: 'Minutes',
      },
    ],
  },
  {
    id: 'microllm',
    path: '/projects/microllm/',
    title: 'MicroLLM-PrivateStack',
    description: 'How a local LLM handles repeated prompts with a private cache, what still gets checked, and how long five test requests took.',
    interactive: true,
  },
  {
    id: 'monitor-forecast-diagnose',
    path: '/projects/theta-monitoring/',
    title: 'THETA Monitoring',
    description: 'During my internship, I helped build a dashboard and AI assistant for data center operators investigating thermal alerts and missing telemetry.',
    sections: [
      {
        heading: 'Try the public simulation',
        body: 'ThetaLab simulates 24 hosts across three racks. Choose “Temperatur meningkat” to follow a CPU warning on DEMO-24, then try “Sensor tidak tersedia” to explore a missing reading. The demo uses simulated forecasts and rule-based assistant replies. The following screenshots show the separate internship system with identifiers hidden.',
        screen: 'Demo',
      },
      {
        heading: 'Why a cooling forecast still shows a critical alert',
        body: 'In this example, the CPU sensor reports 97°C. The 15-minute estimate is 79.7°C. Clearing the alert based on that estimate could hide an overheating server. THETA keeps the measured status visible and draws the forecast as a dashed line.',
        screen: 'Forecast',
      },
      {
        heading: 'Trace an alert to a sensor',
        body: 'The alert queue pairs each measured temperature with the threshold it crossed. Operators can check the severity and decide which host to inspect first. A separate no-data state flags machines that have stopped reporting.',
        screen: 'Alerts',
      },
      {
        heading: 'Ask which rack is hottest',
        body: 'The diagnostic assistant compares rack averages, peak readings and reporting coverage. Operators can check how many hosts contributed to each average before deciding where to investigate.',
        screen: 'Diagnosis',
      },
      {
        heading: 'How the team built and evaluated forecasts',
        body: 'The system reads telemetry from PostgreSQL and stores history in SQLite. It estimates CPU and GPU temperatures at 1, 5 and 15 minutes, using LightGBM when the model and inputs are available. Evaluation pairs each forecast with a later reading for the same host, sensor and horizon. The screenshots illustrate the workflow. They do not establish forecast accuracy.',
      },
      {
        heading: 'My contribution',
        body: 'I contributed to dashboard views, consistent host status across screens, diagnostic assistant responses, testing and technical documentation. The examples use separate snapshots with demo labels or hidden identifiers. The internal dashboard is private.',
      },
    ],
  },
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
      {
        heading: 'Exploratory 24-hour benchmark',
        body: 'The separate 24-hour study compares five models. Chronos-2 recorded the lowest MAE at 32.78 entries per station-hour. This benchmark reused a previously examined test window.',
        walkthrough: {
          src: '/projects/transit-demo.mp4',
          poster: '/projects/transit-benchmark.webp',
          caption: 'Compare the five forecasts over 24 hours, then switch stations in the dashboard.',
        },
      },
    ],
  },
  {
    id: 'live-stt-lab',
    path: '/projects/live-stt-lab/',
    title: 'Live STT Lab',
    description: 'A speech-to-text workbench that compares two adapters in real time and scores saved transcripts using word and character error rates.',
    sections: [
      {
        heading: 'Compare live captions',
        body: 'Live A/B sends the same audio frames to both adapters. The interface shows interim and final captions, highlights differences, and reports first-caption and finalization timing as observed by the browser.',
        walkthrough: {
          src: '/projects/live-stt-lab-trailer.mp4',
          poster: '/projects/live-stt-lab.png',
          aspectRatio: '16 / 9',
          caption: 'Watch the two transcripts update in the workbench. The simulated timings illustrate how the browser reports latency.',
        },
      },
      { heading: 'What counts as an error?', body: 'The reference sentence is “The blue notebook is on the desk.” Adapter A matches all seven words. Adapter B substitutes “deck” for “desk”, so its word error rate is 1 in 7, or 14.3%. These scores describe only this simulated example.' },
      { heading: 'Score saved transcripts', body: 'Saved A/B compares pasted transcripts with a reference and calculates word error rate (WER) and character error rate (CER). Use Play sample in the public demo to try browser-local simulated adapters without a microphone. Their timing values illustrate the interface.' },
    ],
  },
  {
    id: 'captcha-kucing',
    path: '/projects/captcha-kucing/',
    title: 'CAPTCHA Kucing',
    description: 'A pixel-art game that asks you to prove you’re a cat. Pick a character and pass six tests to join Klub Meong.',
    sections: [
      {
        heading: 'Choose your suspect',
        body: 'Oyen Barbar, Tuxedo Elegan, Calico Manja and Void Misterius each have their own expressions and meow. The game draws the characters on an HTML canvas and plays their sounds through the Web Audio API.',
        screen: 'Choose a cat',
      },
      {
        heading: 'Watch the book',
        body: 'Hold the mug or press Space to push it while the owner reads. A second view shows what the owner sees. Release as soon as the book drops. Get caught and the mug slides back.',
        screen: 'First challenge',
      },
      {
        heading: 'Wait for the laser to stop',
        body: 'The fifth test rewards patience. Wait for the outline around the red dot, then tap it. Three well-timed swats clear the test. Finish all six to download a certificate with your cat’s name.',
      },
      {
        heading: 'Play offline',
        body: 'The sprites, sound and game logic fit in one HTML file. Download captcha-kucing.html from the repository and open it in a browser. You can play with a keyboard, mouse or touchscreen.',
      },
    ],
  },
  {
    id: 'ai-signal-desk',
    path: '/projects/ai-signal-desk/',
    title: 'AI Signal Desk',
    description: 'How I designed a library for developers to find an AI agent skill, check its requirements and inspect the source before installing it.',
    sections: [
      {
        heading: 'Start with the task',
        body: 'Suppose you want an agent to inspect a PostgreSQL schema. You know the database and the task, but you may have no idea what the tool is called. I put keyword search and category counts together so either clue can start the search.',
        screen: 'Agent Skills',
      },
      {
        heading: 'Check the environment',
        body: 'In this demo, selecting Coding leaves one result, PostgreSQL Schema & Query Inspector. Its card lists Claude Desktop, Cursor and Cline as declared environments. You can check for your client before opening the instructions.',
        screen: 'Coding filter',
      },
      {
        heading: 'Read before you run',
        body: 'Quick view lists Node.js 20 or later, read-only access to PostgreSQL and a client that supports the Model Context Protocol (MCP). The listing describes the intended setup. Use the source link to review what the tool actually does before connecting a database.',
        walkthrough: {
          src: '/projects/signal-demo.mp4',
          poster: '/projects/signal-coding.webp',
          caption: 'Screen recording of the Coding filter and the inspector’s Quick view.',
        },
      },
    ],
  },
  {
    id: 'ritma',
    path: '/projects/ritma/',
    title: 'RITMA / LUNARA',
    description: 'A cycle and wellness tracker that connects daily check-ins to monthly patterns. Explore 13 chapters and 32 app screens, from mood tracking to a private health report.',
    sections: [
      {
        heading: 'Start with one day',
        body: 'I designed LUNARA around the Today screen. A person can choose a mood, rate energy and stress, and add a note. Sleep, symptoms, hydration and medication logs give that day more context.',
        walkthrough: {
          src: '/projects/ritma-demo.mp4',
          poster: '/projects/ritma.webp',
          caption: 'Original screen recording of the welcome screen, daily dashboard, mood tracker and calendar with sample records.',
        },
      },
      {
        heading: 'Separate records from estimates',
        body: 'The calendar uses solid markers for logged period days and a dotted outline for estimated dates. The app also has dedicated views for fertility tracking, pregnancy and perimenopause.',
      },
      {
        heading: 'Look back with Lunar Wrapped',
        body: 'Four cards recap the month. In the sample account, Calm appears on five of the fourteen days with mood entries. Showing the number of check-ins makes gaps in the record visible.',
      },
      {
        heading: 'Choose what Lumi can use',
        body: 'AI Care answers educational questions from a library of topics with sources. An optional local Ollama model helps match questions to topics. Including a personal summary is a separate choice for each message.',
      },
      {
        heading: 'Keep control of the record',
        body: 'The Node.js app stores records in an encrypted SQLite database. Users can choose whether to include journal notes in a PDF or CSV report. A revocable partner link shows a read-only summary that excludes journals and individual symptom entries.',
      },
    ],
  },
  {
    id: 'fotorame',
    path: '/projects/fotorame/',
    title: 'FotoRame',
    description: 'A browser photobooth for friends in different places. Watch four friends share a countdown and turn three poses into a pair of digital photostrips.',
    sections: [
      {
        heading: 'Pick a frame together',
        body: 'The gallery shows the same sample photos across 17 designs so friends can compare layouts. The Jakarta–Jogja design puts a boarding pass on one strip and a postcard on the other.',
        screen: 'Frames',
      },
      {
        heading: 'Set up the shot',
        body: 'The host chooses one to six people and two to four poses per strip. In this example, Naya selects four people and three poses. The preview shows the group in a two-by-two grid.',
        screen: 'Create',
      },
      {
        heading: 'Meet in the room',
        body: 'Friends paste an invitation link or enter an eight-character code and a nickname. Once everyone is ready, a shared countdown cues each pose. The group can save the finished photostrip.',
        screen: 'Join',
      },
    ],
  },
  {
    id: 'luminawall',
    path: '/projects/luminawall/',
    title: 'LuminaWall',
    description: 'A browser studio for generative wallpapers. See how LuminaWall draws forests, strange attractors and fractal plants, then exports PNGs up to 8K.',
    sections: [
      {
        heading: 'Frame the landscape',
        body: 'Misty Pines builds depth from six layers of trees and hills. Change the palette to adjust the light, then switch between a phone, tablet and monitor to check the crop. The device frame stays out of the PNG.',
        screen: 'Studio',
      },
      {
        heading: 'Trace a million points',
        body: 'In Attractor Lab, each point determines where the next one lands. Four sliders change the de Jong equations. Even a small adjustment can turn a narrow loop into a broad fan. A background worker computes the points while the controls stay available.',
        screen: 'Attractor',
      },
      {
        heading: 'Grow a plant from a rule',
        body: 'L-System Lab repeats a branching rule five times to draw the plant below. The result has 1,488 line segments. Change the 25-degree angle to spread the branches apart or pull them closer together.',
        screen: 'L-System',
      },
      {
        heading: 'Watch the studio in use',
        body: 'This screen recording follows the same controls through three landscape styles. The browser renders a lightweight preview and draws the full image at the selected resolution on export.',
        walkthrough: {
          src: '/projects/lumina-demo.mp4',
          poster: '/projects/luminawall-studio.webp',
          aspectRatio: '1100 / 720',
          caption: 'Screen recording of the switch from pine forests to desert dunes and lunar arches.',
        },
      },
    ],
  },
  {
    id: 'adaptive-cdss',
    path: '/projects/adaptive-cdss/',
    title: 'Adaptive CDSS',
    description: 'When should a rule override a learned decision? This prescription review simulation tests a Q-learning agent against incomplete records.',
    sections: [
      {
        heading: 'Hide part of the record',
        body: 'The simulator keeps a complete record for evaluation but hides each condition from the agent with a probability of 40%. The agent has to decide using just the information it can see.',
        screen: 'Missing data',
      },
      {
        heading: 'Follow one decision',
        body: 'At a visible risk score of 8 or higher, the rules immediately suggest an alternative. Below 8, the Q-learning agent proposes an action. In this example the score is 5 and the agent proposes approval. A rule changes that approval to a warning because the score falls between 3 and 7.',
        screen: 'Veto',
      },
      {
        heading: 'Check what the model missed',
        body: 'The evaluation counts a miss when the system approves a simulated prescription with a full-record risk score of at least 8. The project README reports two such misses across 1,000 episodes. These results describe the simulator only. Clinical performance remains untested here.',
        screen: 'Results',
      },
    ],
  },
  {
    id: 'equilibriumx',
    path: '/projects/equilibriumx/',
    title: 'EquilibriumX',
    description: 'A supplier wants a higher price. A retailer wants a lower one. Follow four offers in a two-agent negotiation simulator to see where they agree.',
    sections: [
      {
        heading: 'Where can both agents gain?',
        body: 'The supplier pays $5,771.90 for the goods. The retailer values them at $7,155.82. A price between those two amounts leaves both agents with a positive margin.',
      },
      {
        heading: 'Replay the negotiation',
        body: 'The first three offers fall outside that range. On the fourth turn, the retailer offers $6,606.70 and the supplier accepts. This demo uses randomly sampled prices and mock messages with seed 321. It illustrates one run and does not establish that a trained strategy reaches a Nash equilibrium.',
      },
      {
        heading: 'What did each agent earn?',
        body: 'The supplier earns $834.81 above cost and the retailer saves $549.12 against its valuation. The simulator divides each margin by 10,000 and applies a 1% discount per turn. After four turns the rewards are 0.0802 for the supplier and 0.0527 for the retailer.',
      },
    ],
  },
] as const;

export type ProjectPageData = (typeof projectPages)[number];

export const findProjectPage = (pathname: string) =>
  projectPages.find(page => page.path === pathname || page.path.slice(0, -1) === pathname);

export const findProjectPageById = (id: string) => projectPages.find(page => page.id === id);
