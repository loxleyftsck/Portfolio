import { Maximize, X } from 'lucide-react';
import { useRef } from 'react';
import type { Project } from '../../data/portfolio';
import LunaraTour from './LunaraTour';
import EquilibriumReplay from './EquilibriumReplay';
import BaliCallReplay from './BaliCallReplay';

type Film = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export default function ProjectVideo({ project }: { project: Pick<Project, 'title' | 'walkthrough' | 'image'> }) {
  const { walkthrough, image, title } = project;
  const player = useRef<Film>(null);
  const theater = useRef<HTMLDialogElement>(null);
  if (!walkthrough) return null;

  const video = <video ref={player} className="study-video" controls muted={!walkthrough.withSound} playsInline preload="none"
    style={{ aspectRatio: walkthrough.aspectRatio }}
    src={walkthrough.mobileSrc ? undefined : walkthrough.src} poster={walkthrough.poster ?? image?.src}
    aria-label={title + ' walkthrough. ' + walkthrough.caption}>
    {walkthrough.mobileSrc && <>
      <source media="(max-width: 760px)" src={walkthrough.mobileSrc} type="video/mp4" />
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
