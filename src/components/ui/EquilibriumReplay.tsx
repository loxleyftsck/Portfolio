import { ChevronDown, Play } from 'lucide-react';
import { useEffect, useId, useState, type ReactNode, type RefObject } from 'react';
import './equilibrium.css';

const chapters = [
  { start: 0, label: 'Intro' },
  { start: 2.04, label: 'Agents' },
  { start: 4.06, label: 'Offers' },
  { start: 7.04, label: 'Counters' },
  { start: 10.08, label: 'Deal' },
];

// NegotiatorEnv demo, seed 321. Seek just past the transition into each turn.
const offers = [
  { start: 4.05, role: 'Supplier', price: '$8,418.58' },
  { start: 5.57, role: 'Retailer', price: '$5,490.69' },
  { start: 7.08, role: 'Supplier', price: '$7,511.54' },
  { start: 8.56, role: 'Retailer', price: '$6,606.70' },
];

type ReplayProps = {
  children: ReactNode;
  player: RefObject<HTMLVideoElement | null>;
  playChapter: (start: number) => void;
};

export default function EquilibriumReplay({ children, player, playChapter }: ReplayProps) {
  const [open, setOpen] = useState(true);
  const [time, setTime] = useState(0);
  const historyId = useId();
  const activeChapter = chapters.findLastIndex(item => item.start <= time);
  const activeOffer = offers.findLastIndex(item => item.start <= time);

  useEffect(() => {
    const film = player.current;
    if (!film) return;
    const sync = () => setTime(film.currentTime);
    film.addEventListener('timeupdate', sync);
    film.addEventListener('seeked', sync);
    return () => {
      film.removeEventListener('timeupdate', sync);
      film.removeEventListener('seeked', sync);
    };
  }, [player]);

  function replay(start: number) {
    playChapter(start);
    player.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  return <div className="eq-replay">
    {children}
    <button className="eq-toggle" type="button" aria-expanded={open} aria-controls={historyId}
      onClick={() => setOpen(!open)}>
      Offer history <ChevronDown size={16} aria-hidden="true" />
    </button>
    <div id={historyId} hidden={!open} className="eq-history">
      <div role="group" aria-label="Replay an offer" className="eq-offers">
        {offers.map(({ start, role, price }, index) => (
          <button key={start} type="button" data-agent={role}
            aria-current={index === activeOffer ? 'step' : undefined}
            onClick={() => replay(start + 0.09)}>
            <span>0{index + 1} · {role}<Play size={12} fill="currentColor" aria-hidden="true" /></span>
            <strong>{price}</strong>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Film chapters" className="eq-chapters">
        {chapters.map(({ start, label }, index) => (
          <button key={start} type="button" aria-current={index === activeChapter ? 'step' : undefined}
            onClick={() => replay(start)}>{label}</button>
        ))}
      </div>
    </div>
  </div>;
}
