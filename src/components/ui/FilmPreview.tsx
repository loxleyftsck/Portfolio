import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, VolumeX } from 'lucide-react';
import useReducedMotion from '../../hooks/useReducedMotion';
import type { Project } from '../../data/portfolio';

export type OpenProject = (project: Project, trigger: HTMLButtonElement, playFilm?: boolean) => void;
type ConnectionHints = Navigator & { connection?: { saveData?: boolean } };

export default function FilmPreview({ project, onDetails }: { project: Project; onDetails: OpenProject }) {
  const film = project.walkthrough;
  const reduce = useReducedMotion();
  const [preview, setPreview] = useState<'hover' | 'manual' | null>(null);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const video = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), [reduce]);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const stop = () => setPreview(null);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) stop();
    }, { threshold: 0.35 });
    observer.observe(player);
    document.addEventListener('visibilitychange', stop);
    // Keep the poster visible until a decoded frame is ready.
    void player.play().catch(() => {
      if (player.isConnected && player.paused) stop();
    });
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', stop);
      player.pause();
    };
  }, [preview]);

  if (!film) return null;
  // The two portrait cuts are for the full player. This surface stays widescreen.
  const clip = !film.portraitPoster && film.mobileSrc ? film.mobileSrc : film.src;
  const seconds = film.durationSeconds ?? 15;
  const duration = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
  function stopHover() {
    window.clearTimeout(timer.current);
    setPreview(current => current === 'hover' ? null : current);
  }

  return <div className="film-preview"
    onPointerEnter={event => {
      if (event.pointerType !== 'mouse' || reduce || failed || preview || (navigator as ConnectionHints).connection?.saveData) return;
      timer.current = window.setTimeout(() => {
        if (!document.hidden && !document.querySelector('dialog[open]')) setPreview('hover');
      }, 280);
    }}
    onPointerLeave={stopHover} onPointerCancel={stopHover}>
    <button type="button" className="film-cover" aria-pressed={!!preview}
      aria-label={'Silent preview of ' + project.title}
      onClick={() => {
        window.clearTimeout(timer.current);
        setFailed(false);
        setPreview(preview ? null : 'manual');
      }}>
      <img src={film.poster ?? project.image?.src} alt="" width="1280" height="720" loading="lazy" decoding="async" />
      {preview && <video ref={video} src={clip} muted playsInline aria-hidden="true" tabIndex={-1}
        data-preview="" disablePictureInPicture
        onPlaying={event => event.currentTarget.dataset.ready = 'true'}
        onPause={() => setPreview(null)} onEnded={() => setPreview(null)}
        onError={() => { setFailed(true); setPreview(null); }}
        onTimeUpdate={({ currentTarget }) => {
          if (progress.current && currentTarget.duration) {
            progress.current.style.transform = 'scaleX(' + currentTarget.currentTime / currentTarget.duration + ')';
          }
        }} />}
      <span className="film-status">
        {preview ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
        {failed ? 'Retry preview' : preview ? <VolumeX size={15} /> : <span className="preview-label">Preview</span>}
        <span className="film-duration">{duration}</span>
      </span>
      {preview && <span ref={progress} className="film-progress" />}
    </button>
    <button type="button" className="watch-film" aria-label={'Watch ' + project.title + ' film'} aria-haspopup="dialog"
      onClick={event => {
        window.clearTimeout(timer.current);
        setPreview(null);
        onDetails(project, event.currentTarget, true);
      }}>
      Watch film <Maximize2 size={14} />
    </button>
  </div>;
}
