import { AudioLines, ChevronDown, Play } from 'lucide-react';
import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import './balicall.css';

const chapters = [
  { start: 0, name: 'Intro' },
  { start: 8, name: 'Room' },
  { start: 16, name: 'Speech' },
  { start: 28, name: 'Replay' },
  { start: 36, name: 'Minutes' },
];
const turns = [
  { name: 'Ayu', text: 'Kita mulai dari Bandung.', start: 16.84, end: 20 },
  { name: 'Bima', text: 'Aku kirim jadwalnya Jumat.', start: 20.84, end: 24 },
];

interface ReplayProps {
  children: ReactNode;
  player: RefObject<HTMLVideoElement | null>;
  playChapter: (start: number) => void;
}

export default function BaliCallReplay({ children, player, playChapter }: ReplayProps) {
  const [time, setTime] = useState(0);
  const [shared, setShared] = useState(false);
  const current = chapters.findLastIndex(chapter => time >= chapter.start);
  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const sync = () => setTime(video.currentTime);
    video.addEventListener('timeupdate', sync);
    video.addEventListener('seeked', sync);
    return () => {
      video.removeEventListener('timeupdate', sync);
      video.removeEventListener('seeked', sync);
    };
  }, [player]);
  function jump(start: number) {
    playChapter(start);
    player.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  return <div className="bc-film">
    {children}
    <details className="bc-turns">
      <summary><AudioLines size={17} aria-hidden="true" /> Speaker labels <ChevronDown size={15} aria-hidden="true" /></summary>
      <div className="bc-demo">
        <div className="bc-input" role="group" aria-label="Simulated microphone setup">
          <button type="button" aria-pressed={!shared} onClick={() => setShared(false)}>Separate mics</button>
          <button type="button" aria-pressed={shared} onClick={() => setShared(true)}>Shared mic</button>
        </div>
        <p aria-live="polite">{shared
          ? 'Nemotron separates voices by turn. A person can add names later.'
          : 'Each microphone carries the signed-in participant’s name.'}</p>
        <div className="bc-route" key={String(shared)} aria-label="Simplified speech pipeline">
          <span>{shared ? 'One mic' : 'Two mics'}</span><span>SEA-ASR-ID</span><span>{shared ? 'Speaker turns' : 'Named turns'}</span>
        </div>
        <div className="bc-quotes" role="group" aria-label="Replay a simulated speaker turn">
          {turns.map(({ name, text, start, end }, i) => (
            <button type="button" key={name} aria-current={time >= start && time < end ? 'step' : undefined}
              onClick={() => jump(start)}>
              <Play aria-hidden="true" size={14} fill="currentColor" />
              <span><strong>{shared ? 'Speaker ' + (i + 1) : name}</strong><span lang="id">{text}</span></span>
              <time>0:{Math.floor(start)}</time>
            </button>
          ))}
        </div>
        <p>Sample transcript. Select a line to replay its scene. No microphone access required.</p>
      </div>
    </details>
    <div className="bc-chapters" role="group" aria-label="BaliCall chapters">
      {chapters.map(({ name, start }, index) => <button key={name} type="button"
        aria-current={current === index ? 'step' : undefined} onClick={() => jump(start)}>{name}</button>)}
    </div>
  </div>;
}
