import { useEffect, useState, type RefObject } from 'react';
import { AudioLines } from 'lucide-react';

export default function BackgroundMusic({ audioRef }: { audioRef: RefObject<HTMLAudioElement | null> }) {
  const [playing, setPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.24;
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleError = () => setAutoplayBlocked(true);

    audio.addEventListener('playing', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));

    return () => {
      audio.pause();
      audio.removeEventListener('playing', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
    };
  }, [audioRef]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/portfolio-soundtrack.mp3" loop preload="none" />
      <button
        className="background-music"
        type="button"
        onClick={togglePlayback}
        title={playing ? 'Pause background music' : 'Play background music'}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        aria-pressed={playing}
      >
        <AudioLines size={28} strokeWidth={1.6} aria-hidden="true" />
        <span>{playing ? 'MUSIC ON' : autoplayBlocked ? 'PLAY MUSIC' : 'MUSIC OFF'}</span>
      </button>
    </>
  );
}
