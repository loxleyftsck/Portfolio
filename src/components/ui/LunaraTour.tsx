import { ChevronLeft, ChevronRight, Images, Play, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { lunaraChapters as chapters } from '../../data/lunara';
import './lunara.css';

// The last chapter returns to the same dashboard shown in the introduction.
const screens = Array.from(new Map(chapters.flatMap(chapter =>
  chapter.screens.map(screen => [screen.id, screen] as const)
)).values());

function timeLabel(seconds: number) {
  return '0:' + String(Math.floor(seconds)).padStart(2, '0');
}

type TourProps = {
  children: ReactNode;
  player: RefObject<HTMLVideoElement | null>;
  playChapter: (start: number) => void;
};

export default function LunaraTour({ player, playChapter, children }: TourProps) {
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const chapter = chapters[active];
  const screen = index === null ? null : screens[index];

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const sync = () => setActive(Math.max(0, chapters.findLastIndex(item => item.start <= video.currentTime)));
    video.addEventListener('timeupdate', sync);
    return () => video.removeEventListener('timeupdate', sync);
  }, [player]);

  useEffect(() => {
    const row = rail.current;
    const button = row?.querySelector<HTMLButtonElement>('[aria-current]');
    if (!row || !button) return;
    // Move only the chapter strip. Scrolling the page would interrupt playback.
    const center = button.offsetLeft + button.offsetWidth / 2;
    row.scrollLeft = center - row.clientWidth / 2;
  }, [active]);

  function openGallery() {
    player.current?.pause();
    setIndex(screens.findIndex(item => item.id === chapter.screens[0].id));
    dialog.current?.showModal();
  }

  function move(delta: number) {
    setIndex(i => ((i ?? 0) + delta + screens.length) % screens.length);
    setZoomed(false);
    preview.current?.scrollTo(0, 0);
  }

  function toggleZoom() {
    setZoomed(value => !value);
    preview.current?.scrollTo(0, 0);
  }

  function scrollChapters(direction: number) {
    const row = rail.current;
    if (row) row.scrollBy({ left: direction * row.clientWidth * .8 });
  }

  return <div className="lunara-tour">
    {children}
    <button className="lunara-open" type="button" aria-haspopup="dialog" onClick={openGallery}>
      <Images size={17} aria-hidden="true" /> View {screens.length} screens
    </button>
    <div className="lunara-timeline">
      <button type="button" aria-label="Show earlier chapters" onClick={() => scrollChapters(-1)}>
        <ChevronLeft size={18} />
      </button>
      <div className="lunara-chapters" role="group" aria-label="Film chapters" ref={rail}>
        {chapters.map((item, i) =>
          <button key={item.start} type="button" data-start={item.start}
            aria-current={i === active ? 'true' : undefined} onClick={() => playChapter(item.start)}>
            <time dateTime={'PT' + item.start + 'S'}>{timeLabel(item.start)}</time>
            {item.title}
          </button>
        )}
      </div>
      <button type="button" aria-label="Show later chapters" onClick={() => scrollChapters(1)}>
        <ChevronRight size={18} />
      </button>
    </div>
    <div className="lunara-summary">
      <span>{String(active + 1).padStart(2, '0')} / {chapters.length}</span>
      <div>{chapter.description}</div>
    </div>
    <dialog ref={dialog} className="lunara-dialog" aria-label="LUNARA app screens"
      onClose={() => { setIndex(null); setZoomed(false); }}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        move(e.key === 'ArrowLeft' ? -1 : 1);
      }}
      onClick={e => {
        if (e.target !== e.currentTarget) return;
        const box = e.currentTarget.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
          e.currentTarget.close();
      }}>
      <div className="lunara-bar">
        <span>LUNARA <span>/ App gallery</span></span>
        <button type="button" className="lunara-zoom" aria-label="Zoom screenshot"
          aria-pressed={zoomed} onClick={toggleZoom}>{zoomed ? <ZoomOut /> : <ZoomIn />}</button>
        <button type="button" className="lunara-close" aria-label="Close gallery"
          onClick={() => dialog.current?.close()}><X /></button>
      </div>
      {screen && index !== null && <>
        <div ref={preview} className="lunara-preview" data-zoomed={zoomed}
          onTouchStart={e => {
            const point = e.touches[0];
            touch.current = e.touches.length === 1 && !zoomed ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchEnd={e => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}>
          <img key={screen.id} width="780" height="1688" src={'/projects/lunara/' + screen.id + '.webp'}
            alt={'LUNARA ' + screen.title + ' screen with sample data'} onClick={toggleZoom} />
        </div>
        <div className="lunara-info" aria-live="polite" aria-atomic="true">
          <span>SCREEN {String(index + 1).padStart(2, '0')} / {screens.length}</span>
          <strong>{screen.title}</strong>
          <div>{screen.description}</div>
        </div>
        <div className="lunara-controls">
          <button className="lunara-prev" type="button" aria-label="Previous screen" onClick={() => move(-1)}><ChevronLeft /></button>
          <button className="lunara-next" type="button" aria-label="Next screen" onClick={() => move(1)}><ChevronRight /></button>
          <button type="button" className="lunara-play" onClick={() => {
            dialog.current?.close();
            const section = chapter.screens.some(s => s.id === screen.id)
              ? chapter
              : chapters.find(item => item.screens.some(s => s.id === screen.id));
            playChapter(section?.start ?? 0);
          }}><Play size={15} /> Play chapter</button>
        </div>
      </>}
    </dialog>
  </div>;
}
