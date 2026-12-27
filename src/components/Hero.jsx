import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { hero, site } from '../data/site.js';
import { Button, Reveal, Words, ease, spring } from './ui.jsx';

const tabs = [['Home', '#home'], ['Updates', '#updates'], ['About Us', '#about']];

function Nav() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <Reveal as="nav" from={{ y: 10 }} transition={spring} className={open ? 'nav is-open' : 'nav'} aria-label="Main">
      <div className="nav-head">
        <img className="nav-logo" src="/img/logo.webp" alt="Fitness" />
        <button type="button" className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6L18 18M18 6L6 18" /> : <path d="M4 5H20M4 12H20M4 19H20" />}
          </svg>
        </button>
      </div>
      <div className="nav-tabs">
        {tabs.map(([label, href], i) => (
          <a key={label} href={href} className={i === tab ? 'is-on' : ''} onClick={() => setTab(i)}>{label}</a>
        ))}
      </div>
      <Button className="nav-cta">Get Started</Button>
      <div className="nav-drawer" inert={!open}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#services" onClick={() => setOpen(false)}>Services</a>
        <Button>Get Started</Button>
      </div>
    </Reveal>
  );
}

function VideoModal({ onClose }) {
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener('keydown', key);
    };
  }, [onClose]);
  const small = { opacity: 0, scale: 0.96, x: '-50%', y: '-50%' };
  const pop = { type: 'spring', bounce: 0.25, duration: 0.25 };
  return (
    <>
      <div className="modal-shade" onClick={onClose} />
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label="Video" data-lenis-prevent
        initial={small} animate={{ ...small, opacity: 1, scale: 1 }} exit={small} transition={pop}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${site.videoId}?autoplay=1&mute=1&rel=0`} title="Video" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" />
        <button type="button" className="modal-close" aria-label="Close video" onClick={onClose} autoFocus>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" /></svg>
        </button>
      </motion.div>
    </>
  );
}

export default function Hero() {
  const [video, setVideo] = useState(false);
  const light = { initial: { opacity: 0.001 }, animate: { opacity: 1 }, transition: { duration: 2, ease } };
  return (
    <header className="hero" id="home">
      <motion.img className="light light-right" src="/img/light-right.webp" alt="" {...light} />
      <motion.img className="light light-left" src="/img/light-left.webp" alt="" {...light} />
      <Nav />
      <div className="hero-content">
        <div className="hero-heading">
          <Words as="h1" text={hero.title} className="display hero-title" />
          <Reveal className="lead hero-text" from={{ y: 10 }} transition={spring}>
            {hero.text.map((t) => <p key={t}>{t}</p>)}
          </Reveal>
        </div>
        <Reveal className="hero-actions" from={{ y: 10 }} transition={spring}>
          <Button variant="white">{hero.cta}</Button>
          <Button variant="large">{hero.cta}</Button>
        </Reveal>
      </div>
      <button type="button" className="watch" aria-label="Watch video" onClick={() => setVideo(true)} />
      {createPortal(<AnimatePresence>{video && <VideoModal key="video" onClose={() => setVideo(false)} />}</AnimatePresence>, document.body)}
    </header>
  );
}
