export type LunaraChapter = {
  start: number;
  title: string;
  description: string;
  screens: { id: string; title: string; description: string }[];
};

export const lunaraChapters: LunaraChapter[] = [
  {
    start: 0,
    title: 'Meet LUNARA',
    description: 'Follow a daily check-in from the first mood entry to a month of cycle and wellness patterns.',
    screens: [
      { id: 'welcome', title: 'Welcome', description: 'Choose English or Bahasa Indonesia, then sign in or create an account.' },
      { id: 'home', title: 'Today', description: 'See your cycle day, the next estimated period window and today’s check-in together.' },
    ],
  },
  {
    start: 3.5,
    title: 'Daily check-in',
    description: 'Choose a mood, rate energy and stress, then add a private journal entry.',
    screens: [
      { id: 'mood', title: 'Mood tracker', description: 'Pick one of five moods. Tap or hold the character to see how it reacts.' },
    ],
  },
  {
    start: 7.5,
    title: 'Symptoms & habits',
    description: 'Track symptoms, sleep, hydration, daily habits and medications alongside your cycle.',
    screens: [
      { id: 'symptom-sheet', title: 'Symptoms', description: 'Choose a symptom and record how intense it feels.' },
      { id: 'sleep-sheet', title: 'Sleep', description: 'Adjust the duration and rate how restful the night was.' },
      { id: 'habits-sheet', title: 'Daily habits', description: 'Log water intake, weight and intimacy. Add custom tags for activities like walking or yoga.' },
      { id: 'meds', title: 'Medications', description: 'Record a contraceptive method and mark a medication or supplement as taken or missed.' },
    ],
  },
  {
    start: 12.5,
    title: 'Cycle calendar',
    description: 'Review your period history, correct dates and see how the calendar distinguishes estimates from logged days.',
    screens: [
      { id: 'cycle', title: 'Cycle tracker', description: 'Solid markers show recorded days. A dotted outline marks the estimated range for the next start.' },
      { id: 'period-sheet', title: 'Period dates', description: 'Select a start date and add the end date when you know it.' },
    ],
  },
  {
    start: 16.5,
    title: 'Cycle Orbit',
    description: 'Explore the four cycle phases and browse ideas for nutrition, movement and self-care.',
    screens: [
      { id: 'phase', title: 'Phase details', description: 'Select a phase in the orbit to read about it and review your own observations.' },
      { id: 'wellness', title: 'Wellness library', description: 'Switch between phases in the Cycle Syncing Guide or start a breathing exercise.' },
    ],
  },
  {
    start: 20.5,
    title: 'Fertility tracking',
    description: 'View a 30-day basal body temperature chart alongside LH test results and cervical mucus observations.',
    screens: [
      { id: 'fertility', title: 'Temperature chart', description: 'Compare individual temperature readings with the 30-day average.' },
      { id: 'fertility-sheet', title: 'Body signals', description: 'Log temperature, flow intensity, LH test results and cervical mucus for a selected day.' },
    ],
  },
  {
    start: 24.5,
    title: 'Life stages',
    description: 'Pregnancy mode offers weekly checklists and a kick counter. Perimenopause mode tracks symptom trends.',
    screens: [
      { id: 'pregnancy', title: 'Pregnancy', description: 'Check weekly milestones, count movements and save a kick session.' },
      { id: 'peri-trend', title: 'Perimenopause', description: 'Review hot flashes, night sweats and poor sleep over the last 30 days.' },
    ],
  },
  {
    start: 29.5,
    title: 'Insights',
    description: 'Compare cycle lengths and see which moods and symptoms you logged most often in each phase.',
    screens: [
      { id: 'insights', title: 'Overview', description: 'See your average cycle length, energy score and short summaries based on your entries.' },
      { id: 'insights-trends', title: 'Cycle trends', description: 'Compare recent intervals between period starts on a timeline.' },
      { id: 'insights-patterns', title: 'Phase patterns', description: 'Choose a mood or symptom to see how its recorded frequency varies by phase.' },
      { id: 'insights-report', title: 'Visit preparation', description: 'Review patterns, prepare questions or open a health report before an appointment.' },
    ],
  },
  {
    start: 33.5,
    title: 'AI Care with Lumi',
    description: 'Ask Lumi about cycle phases, check the sources and choose whether to include a personal summary for each question.',
    screens: [
      { id: 'companion', title: 'Meet Lumi', description: 'Start with a topic such as cycle timing, estimates or preparing for a visit.' },
      { id: 'chat', title: 'AI Care', description: 'Read Lumi’s explanation and expand Sources to check the references.' },
      { id: 'breath', title: 'Guided breathing', description: 'Start a 4-7-8 breathing exercise and follow the visual cues.' },
    ],
  },
  {
    start: 39.5,
    title: 'Lunar Wrapped',
    description: 'Look back at your month in four stories about cycle length, mood, rest and energy.',
    screens: [
      { id: 'wrapped1', title: 'Monthly rhythm', description: 'See the median cycle length calculated from recorded intervals.' },
      { id: 'wrapped2', title: 'Most frequent mood', description: 'Compare mood counts across the days you checked in.' },
      { id: 'wrapped3', title: 'Energy & sleep', description: 'Review average sleep duration and energy ratings together.' },
      { id: 'wrapped4', title: 'Lumi’s reflection', description: 'Read a closing reflection that leaves private journal entries out of the recap.' },
    ],
  },
  {
    start: 43.5,
    title: 'Reports & sharing',
    description: 'Preview imported sleep and temperature data, export a health report or share a read-only cycle summary.',
    screens: [
      { id: 'report', title: 'Health report', description: 'Choose a date range and decide whether to include journal notes before downloading a PDF or CSV.' },
      { id: 'partner', title: 'Partner access', description: 'Create a link you can revoke. Journal notes and individual symptom entries stay private.' },
    ],
  },
  {
    start: 49.5,
    title: 'Privacy & settings',
    description: 'Set a PIN, blur sensitive details and choose a language, theme and daily reminder.',
    screens: [
      { id: 'privacy', title: 'Privacy & data', description: 'Pause tracking by withdrawing consent, download your account data or delete your account.' },
      { id: 'settings', title: 'Display settings', description: 'Choose a theme, blur sensitive details or use “Daily Notes” for the browser tab and reminders.' },
      { id: 'sage', title: 'Botanical Sage', description: 'See the daily dashboard in soft greens.' },
      { id: 'night', title: 'Warm Night', description: 'Switch to a dark plum palette for low light.' },
    ],
  },
  {
    start: 55,
    title: 'Back to today',
    description: 'Return to the dashboard or revisit a chapter to explore its screens up close.',
    screens: [
      { id: 'home', title: 'Daily dashboard', description: 'The home screen brings cycle dates, mood, energy and stress back into one view.' },
    ],
  },
];
