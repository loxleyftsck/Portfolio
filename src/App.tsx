import { useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Impact from './sections/Impact';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import ScrollProgress from './components/ui/ScrollProgress';
import BackgroundMusic from './components/ui/BackgroundMusic';

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell" onPlayCapture={({ target, currentTarget }) => {
        // A queued play event can arrive after the player has already handed off to the theater.
        if (!(target instanceof HTMLMediaElement) || target.muted || target.paused) return;
        currentTarget.querySelectorAll<HTMLMediaElement>('audio, video').forEach(media => {
          if (media !== target && !media.paused) media.pause();
        });
      }}>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <Navbar music={<BackgroundMusic audioRef={audioRef} />} />
        <main id="main">
          <Hero audioRef={audioRef} />
          <Projects />
          <About />
          <Skills />
          <Impact />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
