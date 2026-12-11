import useReducedMotion from '../hooks/useReducedMotion';
import OpeningIntro from '../components/ui/OpeningIntro';
import { GithubIcon } from '../components/ui/SocialIcons';
import { lazy, Suspense, useEffect, useRef, useState, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { meta, projects, social } from '../data/portfolio';

function ScenePlaceholder() {
  return <img className="scene-loading" src="/art/galaxy.webp"
    alt="" width="820" height="765" decoding="async" />;
}

const HeroScene = lazy(() => import('../components/visuals/HeroScene')
  .catch(() => ({ default: ScenePlaceholder })));
const acuanDemo = projects.find(project => project.id === 'indogovrag')?.demo;

export default function Hero({ audioRef }: { audioRef: RefObject<HTMLAudioElement | null> }) {
  const [paused, setPaused] = useState(false);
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
    <section id="hero" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <motion.p className="hero-role"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {meta.title} <span>/</span> RAG & multi-agent systems
          </motion.p>
          <OpeningIntro audioRef={audioRef} />
          <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            Herald<br /><span>Samuel<br />Ginting<span className="accent">.</span></span>
          </motion.h1>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">View Projects <ArrowUpRight size={18} /></a>
            {acuanDemo && <a className="button button-quiet" href={acuanDemo} target="_blank" rel="noopener noreferrer">
              Acuan Live Demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>}
            <a aria-label="GitHub" href={social.github} className="button button-quiet" target="_blank" rel="noopener noreferrer">
              <GithubIcon size={17} />
            </a>
          </div>
          <motion.div className="hero-summary" initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.28 }}>
            <p className="hero-description">{meta.tagline}</p>
            {acuanDemo && (
              <aside className="hero-feature" aria-label="Featured project">
                <p>For Acuan, I built keyword search for Indonesian regulations and a view of the source passages behind each result.</p>
              </aside>
            )}
          </motion.div>
        </div>
        <div className="hero-visual" ref={visual}>
          {sceneRequested && !reducedMotion ? (
            <Suspense fallback={<ScenePlaceholder />}>
              <HeroScene paused={paused} />
            </Suspense>
          ) : <ScenePlaceholder />}
          <button type="button" className="scene-pause" onClick={() => setPaused(value => !value)}
            aria-label={reducedMotion ? 'Animation off: reduced motion enabled in device settings' : paused ? 'Resume galaxy animation' : 'Pause galaxy animation'}
            disabled={reducedMotion} title={reducedMotion ? 'Animation is off because reduced motion is enabled in your device settings.' : undefined}>
            {paused && !reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{reducedMotion ? 'Motion off' : paused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
        <div className="hero-bottom">
          <p className="availability"><span />{meta.available ? 'Available for opportunities' : 'Building AI systems'}</p>
          <p>{meta.location}</p>
        </div>
      </div>
    </section>
  );
}
