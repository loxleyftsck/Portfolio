import useReducedMotion from '../hooks/useReducedMotion';
import OpeningIntro from '../components/ui/OpeningIntro';
import { GithubIcon } from '../components/ui/SocialIcons';
import { lazy, Suspense, useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { meta, projects, social } from '../data/portfolio';
import './Hero.css';

function ScenePlaceholder() {
  return <div className="scene-fallback" aria-hidden="true" />;
}

const HeroScene = lazy(() => import('../components/visuals/HeroScene')
  .catch(() => ({ default: ScenePlaceholder })));
const theta = projects.find(project => project.id === 'monitor-forecast-diagnose');

function FeaturedFilm({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const film = theta?.walkthrough;
  if (!theta || !film) return null;

  function watch() {
    dialog.current?.showModal();
    onOpenChange(true);
    // Use the visitor's click for sound. Native controls remain available if playback is blocked.
    video.current?.play().catch(() => {});
  }

  return (
    <>
      <button className="hero-film" type="button" onClick={watch} aria-haspopup="dialog"
        aria-label={`Watch ${theta.title} film, 15 seconds`}>
        <span className="hero-poster">
          <img width="1280" height="720" src={film.poster} alt="" />
          <span className="hero-play"><Play fill="currentColor" aria-hidden="true" /></span>
          <span className="hero-duration">0:15</span>
        </span>
        <span className="hero-film-caption">
          <span>{theta.title}<small>Watch film · 0:15</small></span>
          <ArrowUpRight aria-hidden="true" />
        </span>
      </button>
      <dialog ref={dialog} className="hero-theater" aria-labelledby="hero-film-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          onOpenChange(false);
          if (!video.current) return;
          video.current.pause();
          video.current.currentTime = 0;
        }}>
        <div>
          <strong id="hero-film-title">{theta.title}</strong>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close film"><X size={20} /></button>
        </div>
        <video ref={video} src={film.src} poster={film.poster} controls playsInline preload="none"
          aria-label={theta.title} aria-describedby="hero-film-caption" />
        <p id="hero-film-caption">{film.caption}</p>
        <div>
          <a href="/projects/theta-monitoring/">Case study <ArrowUpRight size={16} /></a>
          {theta.demo && <a href={theta.demo} target="_blank" rel="noopener noreferrer">THETA Live Demo <ArrowUpRight size={16} /></a>}
        </div>
      </dialog>
    </>
  );
}

export default function Hero({ audioRef }: { audioRef: RefObject<HTMLAudioElement | null> }) {
  const [paused, setPaused] = useState(false);
  const [watchingFilm, setWatchingFilm] = useState(false);
  const [sceneRequested, setSceneRequested] = useState(false);
  const visual = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (sceneRequested || reducedMotion || !visual.current) return;
    const pointsToHero = () => ['', '#main', '#hero'].includes(window.location.hash);
    let waitingForAnchor = !pointsToHero();
    let inView = false;
    let cancelPending: (() => void) | undefined;
    const schedule = () => {
      if (waitingForAnchor || !inView || cancelPending || document.readyState !== 'complete') return;
      const start = () => setSceneRequested(true);
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(start, { timeout: 1500 });
        cancelPending = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(start, 300);
        cancelPending = () => window.clearTimeout(id);
      }
    };
    const onHashChange = () => {
      if (pointsToHero()) {
        waitingForAnchor = false;
        schedule();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.15;
      if (inView) schedule();
      else {
        waitingForAnchor = false;
        cancelPending?.();
        cancelPending = undefined;
      }
    }, { threshold: 0.15 });
    observer.observe(visual.current);
    window.addEventListener('load', schedule, { once: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', schedule);
      window.removeEventListener('hashchange', onHashChange);
      cancelPending?.();
    };
  }, [sceneRequested, reducedMotion]);

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-main">
          <div className="hero-art" aria-hidden="true">
            <div className="hero-visual" ref={visual}>
              {sceneRequested && !reducedMotion ? (
                <Suspense fallback={<ScenePlaceholder />}>
                  <HeroScene paused={paused || watchingFilm} />
                </Suspense>
              ) : <ScenePlaceholder />}
            </div>
            <div className="hero-wordmark" />
            <img className="hero-portrait" src="/hero-herald.webp" width="1024" height="1536"
              alt="" fetchPriority="high" draggable={false} />
          </div>
          <div className="hero-copy">
            <p className="hero-availability">
              {meta.available ? 'Open to work' : 'Building AI systems'} <span>/</span> Jakarta, ID
            </p>
            <h1 id="hero-title">Herald Samuel<br />Ginting<span>.</span></h1>
            <p className="hero-role">{meta.title}</p>
            <p className="hero-description">I build AI systems for search, speech and forecasting.</p>
            <div className="hero-links">
              <a href="#all-projects">View projects <ArrowUpRight aria-hidden="true" /></a>
              <a href={social.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={24} /> GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <FeaturedFilm onOpenChange={setWatchingFilm} />
        </div>
        <div className="hero-bottom">
          <a href="#projects" aria-label="Scroll to explore projects"><ArrowDown aria-hidden="true" /> <span>Scroll to explore</span></a>
          <button type="button" className="hero-motion" onClick={() => setPaused(value => !value)}
            aria-label={reducedMotion ? 'Galaxy animation off, reduced motion enabled' : paused ? 'Resume galaxy animation' : 'Pause galaxy animation'}
            disabled={reducedMotion}>
            {paused && !reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {reducedMotion ? 'Motion off' : paused ? 'Resume' : 'Pause'}
          </button>
          <OpeningIntro audioRef={audioRef} />
        </div>
      </div>
    </section>
  );
}
