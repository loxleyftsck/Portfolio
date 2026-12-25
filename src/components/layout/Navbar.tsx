import useReducedMotion from '../../hooks/useReducedMotion';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { projects } from '../../data/portfolio';
import './Navbar.css';

const navLinks = [
  { label: `Work (${projects.length})`, href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Impact', href: '#impact' },
  { label: 'Track Record', href: '#experience' },
];

export default function Navbar({ music }: { music: React.ReactNode }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id], main #research'));
      const current = sections.filter(section => section.getBoundingClientRect().top <= 145).at(-1);
      setActive(current ? '#' + current.id : '#hero');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>('#main-navigation a')?.focus({ preventScroll: true });
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    const outside = (event: PointerEvent | FocusEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const resized = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    desktop.addEventListener('change', resized);
    return () => {
      window.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      desktop.removeEventListener('change', resized);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header} data-scrolled={scrolled || undefined}>
      <div className="shell site-nav">
        <a href="#hero" className="wordmark" aria-label="HG.ai home" onClick={() => setOpen(false)}>HG.ai<span>.</span></a>
        <div className="site-menu" id="main-navigation" data-open={open}>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(link => <motion.a key={link.href} href={link.href} onClick={() => setOpen(false)}
              aria-current={active === link.href ? 'location' : undefined}>
              {link.label}
              <ArrowUpRight size={18} aria-hidden="true" />
              {active === link.href && <motion.span className="nav-active-marker" layoutId="nav-active-marker"
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 34 }} />}
            </motion.a>)}
          </nav>
          <div className="nav-preferences">
            {music}
            <button type="button" onClick={toggle} className="icon-button"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'} theme</span>
            </button>
          </div>
        </div>
        <div className="nav-actions">
          <a href="/herald-samuel-ginting-cv.pdf" className="nav-cv" target="_blank" rel="noopener noreferrer"
            aria-label="Open CV (PDF, new tab)" onClick={() => setOpen(false)}>CV <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href="#contact" className="nav-contact" onClick={() => setOpen(false)}>Hire me <ArrowUpRight size={18} aria-hidden="true" /></a>
          <button ref={menuButton} type="button" className="icon-button menu-toggle" onClick={() => setOpen(value => !value)}
            aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={23} /> : <svg width="24" height="24" aria-hidden="true">
              <path d="M2 8h20M2 16h20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>}
          </button>
        </div>
      </div>
    </header>
  );
}
