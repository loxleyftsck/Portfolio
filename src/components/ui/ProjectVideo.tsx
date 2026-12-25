import { Maximize, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '../../data/portfolio';
import LunaraTour from './LunaraTour';
import EquilibriumReplay from './EquilibriumReplay';
import BaliCallReplay from './BaliCallReplay';

type Film = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
const portraitQuery = '(max-width: 760px) and (orientation: portrait)';

export default function ProjectVideo({ project, autoPlay = false }: { autoPlay?: boolean; project: Pick<Project, 'title' | 'walkthrough' | 'image'> }) {
  const { walkthrough, image, title } = project;
  const player = useRef<Film>(null);
  const theater = useRef<HTMLDialogElement>(null);
  const poster = walkthrough?.poster ?? image?.src;
  const portraitPoster = walkthrough?.portraitPoster;
  useEffect(() => {
    const film = player.current;
    if (!film || !portraitPoster || !poster) return;
    const media = window.matchMedia(portraitQuery);
    const syncPoster = () => {
      // Keep the selected cut during playback, including fullscreen rotation.
      if (film.paused && !film.currentTime && !film.autoplay) {
        film.poster = media.matches ? portraitPoster : poster;
        if (film.currentSrc) film.load();
      }
    };
    syncPoster();
    media.addEventListener('change', syncPoster);
    return () => media.removeEventListener('change', syncPoster);
  }, [portraitPoster, poster]);
  if (!walkthrough) return null;

  const video = <video ref={player} className="study-video" autoPlay={autoPlay} controls muted={!walkthrough.withSound} playsInline preload="none"
    data-portrait={portraitPoster ? true : undefined}
    style={{ aspectRatio: portraitPoster ? undefined : walkthrough.aspectRatio }}
    src={walkthrough.mobileSrc ? undefined : walkthrough.src} poster={poster}
    aria-label={title + ' walkthrough. ' + walkthrough.caption}>
    {walkthrough.mobileSrc && <>
      <source media={portraitPoster ? portraitQuery : '(max-width: 760px)'} src={walkthrough.mobileSrc} type="video/mp4" />
      <source src={walkthrough.src} type="video/mp4" />
    </>}
    {walkthrough.tracks?.map(track => (
      <track key={track.lang} kind={track.kind} srcLang={track.lang} label={track.label} src={track.src} />
    ))}
  </video>;

  function playChapter(start: number) {
    const film = player.current;
    if (!film) return;
    film.currentTime = start;
    void film.play().catch(() => film.focus());
  }

  async function playFullscreen() {
    const film = player.current;
    if (!film) return;
    try {
      if (document.fullscreenEnabled && film.requestFullscreen) {
        void film.play().catch(() => film.focus());
        return await film.requestFullscreen();
      }
      if (film.webkitEnterFullscreen) {
        void film.play().catch(() => film.focus());
        return film.webkitEnterFullscreen();
      }
    } catch {
      // An embedded browser may expose fullscreen but reject the request.
    }
    const dialog = theater.current;
    if (!dialog || !film.isConnected) return;
    film.pause();
    const expanded = film.cloneNode(true) as HTMLVideoElement;
    expanded.removeAttribute('class');
    expanded.currentTime = film.ended ? 0 : film.currentTime;
    expanded.muted = film.muted;
    expanded.volume = film.volume;
    dialog.append(expanded);
    Array.from(film.textTracks).forEach((track, i) => { expanded.textTracks[i].mode = track.mode; });
    dialog.showModal();
    void expanded.play().catch(() => expanded.focus());
  }

  const filmPlayer = <div className="film-player">
    {video}
    <button type="button" className="film-expand" onClick={playFullscreen}
      aria-label={'Play ' + title + ' fullscreen'}>
      <Maximize size={16} aria-hidden="true" /> Play fullscreen
    </button>
    <dialog ref={theater} className="film-theater" aria-label={title + ' film'}
      onClose={event => {
        const expanded = event.currentTarget.querySelector('video');
        if (!expanded) return;
        expanded.pause();
        if (player.current) {
          player.current.currentTime = expanded.ended ? 0 : expanded.currentTime;
          player.current.muted = expanded.muted;
          player.current.volume = expanded.volume;
          const original = player.current;
          Array.from(expanded.textTracks).forEach((track, i) => { original.textTracks[i].mode = track.mode; });
        }
        expanded.remove();
      }}>
      <button className="film-expand" type="button" onClick={() => theater.current?.close()}>
        <X size={18} aria-hidden="true" /> Close film
      </button>
    </dialog>
  </div>;
  if (walkthrough.tour === 'balicall') {
    return <BaliCallReplay player={player} playChapter={playChapter}>{filmPlayer}</BaliCallReplay>;
  }
  if (walkthrough.tour === 'equilibriumx') {
    return <EquilibriumReplay player={player} playChapter={playChapter}>{filmPlayer}</EquilibriumReplay>;
  }
  return walkthrough.tour === 'lunara'
    ? <LunaraTour player={player} playChapter={playChapter}>{filmPlayer}</LunaraTour>
    : filmPlayer;
}
