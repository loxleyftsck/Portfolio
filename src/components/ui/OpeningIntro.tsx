import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { Play } from 'lucide-react';
import './OpeningIntro.css';

const duration = 2800;
const musicLeadIn = 350;
const handoffDuration = 420;
const soundtrackCues = [
  { cut: 0.6, reveal: 1.6 },
  { cut: 2.05, reveal: 2.8 },
  { cut: 3.55, reveal: 4.5 },
];
const reducedMotion = '(prefers-reduced-motion: reduce)';
const shots = [
  '/opening/window-profile.webp',
  '/opening/monochrome-flare.webp',
  '/opening/formal-reveal.webp',
];

export default function OpeningIntro({ audioRef }: { audioRef: RefObject<HTMLAudioElement | null> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const handoffTimer = useRef<number | undefined>(undefined);
  const images = useRef<HTMLImageElement[]>([]);
  const manualStart = useRef(false);
  const leadInTimer = useRef<number | undefined>(undefined);

  const beam = useRef<HTMLDivElement>(null);
  const beamAnimation = useRef<Animation | null>(null);

  const play = useCallback(() => {
    const panel = dialog.current;
    if (!panel || panel.open) return;

    const time = audioRef.current && !audioRef.current.paused ? audioRef.current.currentTime : null;
    const cue = time === null ? undefined : soundtrackCues.find(({ cut, reveal }) =>
      cut - time >= 0.18 && cut - time <= 0.85 && reveal - time <= 1.7,
    );
    const cutDelay = cue && time !== null ? (cue.cut - time) * 1000 : 620;
    const revealDelay = cue && time !== null ? (cue.reveal - time) * 1000 : 1130;
    panel.style.setProperty('--opening-cut-delay', cutDelay + 'ms');
    panel.style.setProperty('--opening-reveal-delay', revealDelay + 'ms');
    panel.showModal();

    if (!window.matchMedia(reducedMotion).matches) {
      handoffTimer.current = window.setTimeout(() => {
        if (window.matchMedia(reducedMotion).matches) return;
        const hero = panel.closest('.hero');
        hero?.querySelector('h1')?.animate(
          [{ opacity: 0.72, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
          { duration: 360, easing: 'cubic-bezier(.2,.75,.25,1)' },
        );

        const target = hero?.querySelector('.hero-visual')?.getBoundingClientRect();
        if (!target || !beam.current) return;
        const x = Math.min(window.innerWidth - 24, Math.max(24, target.left + target.width * 0.5));
        const y = Math.min(window.innerHeight - 30, Math.max(30, target.top + target.height * 0.46));
        const startX = window.innerWidth * 0.06;
        const startY = window.innerHeight * 0.78;
        beamAnimation.current = beam.current.animate([
          { transform: 'translate(' + startX + 'px, ' + startY + 'px) scaleX(.45)', opacity: 0 },
          { opacity: 1, offset: 0.23 },
          { transform: 'translate(' + x + 'px, ' + y + 'px) scaleX(.1)', opacity: 0 },
        ], { duration: handoffDuration, easing: 'cubic-bezier(.35,.05,.4,1)' });
      }, duration - handoffDuration);
      timer.current = window.setTimeout(() => panel.close(), duration);
    }
  }, [audioRef]);

  async function replay() {
    if (manualStart.current || dialog.current?.open) return;
    manualStart.current = true;
    window.clearTimeout(leadInTimer.current);

    const audio = audioRef.current;
    const animated = !window.matchMedia(reducedMotion).matches;
    if (audio && animated) audio.currentTime = 0;
    await Promise.allSettled([
      audio?.play(),
      ...images.current.map(img => img.decode()),
    ]);

    const start = () => {
      manualStart.current = false;
      play();
    };
    if (audio && !audio.paused && animated) {
      leadInTimer.current = window.setTimeout(start, musicLeadIn);
    } else {
      start();
    }
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const home = ['', '#hero', '#main'].includes(window.location.hash);
      if (home && !manualStart.current && !window.matchMedia(reducedMotion).matches) play();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [play]);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(handoffTimer.current);
    window.clearTimeout(leadInTimer.current);
  }, []);
  return (
    <>
      <button type="button" className="button button-quiet opening-intro-trigger" onClick={replay}>
        <Play size={15} aria-hidden="true" /> Replay intro
      </button>
      <dialog
        className="opening-intro"
        style={{ animationDuration: duration + 'ms' }}
        ref={dialog}
        aria-label="Portfolio opening"
        onClose={() => {
          window.clearTimeout(timer.current);
          window.clearTimeout(handoffTimer.current);
          beamAnimation.current?.cancel();
        }}
      >
        <div className="opening-intro__photos" aria-hidden="true">
          {shots.map((src, index) => (
            <img
              className="opening-intro__shot"
              src={src}
              ref={node => { if (node) images.current[index] = node; }}
              alt=""
              key={src}
            />
          ))}
        </div>
        <div className="opening-intro__bar">
          <span>Portfolio / Opening</span>
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>Skip intro</button>
        </div>
        <div className="opening-intro__name">
          <p><strong>Herald Samuel Ginting</strong></p>
          <span>AI Engineer</span>
        </div>
        <div className="opening-intro__stripe" aria-hidden="true" />
        <div className="opening-intro__beam" aria-hidden="true" ref={beam} />
        <div className="opening-intro__progress" aria-hidden="true" />
      </dialog>
    </>
  );
}
