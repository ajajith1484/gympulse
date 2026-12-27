import { useEffect, useRef, useState } from 'react';
import { footer, marquee, site } from '../data/site.js';
import { motion } from 'motion/react';
import { Reveal, tween, useSeen } from './ui.jsx';

function Newsletter() {
  const [state, setState] = useState('');
  async function send(e) {
    e.preventDefault();
    if (!site.formEndpoint) return setState('This form is not connected yet.');
    setState('Sending...');
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(e.target) });
      if (!r.ok) throw new Error();
      e.target.reset();
      setState('Thank you, you are subscribed.');
    } catch {
      setState('Something went wrong. Please try again.');
    }
  }
  return (
    <div className="news-wrap" id="updates">
      <Reveal className="news">
        <img className="news-red-right" src="/img/red-right.webp" alt="" />
        <img className="news-red-left" src="/img/red-left.webp" alt="" />
        <Reveal className="news-photo" from={{ x: -80 }}><img src="/img/newsletter.webp" alt="Lifter gripping a barbell" /></Reveal>
        <Reveal className="news-body" from={{ x: 194 }}>
          <div className="news-tags"><span>Subscribe</span><span>Newsletter</span></div>
          <h2>Get the latest <em>updates</em>, special offers, and exclusive event invitations!</h2>
          <form onSubmit={send}>
            <input type="email" name="email" required placeholder="Enter your email address..." aria-label="Email address" autoComplete="email" />
            <button type="submit" aria-label="Subscribe">➤</button>
            <p className="news-state" role="status">{state}</p>
          </form>
        </Reveal>
      </Reveal>
    </div>
  );
}

// Moves 55px a second, and slows to about a third while the pointer is on it. Still below 1024px, like the original.
function Marquee() {
  const track = useRef(null);
  const hover = useRef(false);
  useEffect(() => {
    const el = track.current;
    const wide = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let x = 0, speed = 55, last = performance.now(), id;
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (wide.matches) {
        speed += ((hover.current ? 55 * 0.35 : 55) - speed) * Math.min(dt * 8, 1);
        x = (x + speed * dt) % (el.scrollWidth / 4);
      } else x = 0;
      el.style.transform = `translateX(${-x}px)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <Reveal className="marquee" from={{ y: 56 }} once={false} onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
      <ul ref={track}>
        {[0, 1, 2, 3].flatMap((n) => marquee.map((t) => (
          <li key={n + t} aria-hidden={n > 0}><span>{t}</span><i>●</i></li>
        )))}
      </ul>
    </Reveal>
  );
}

// The still wrapper is what gets watched: on a phone the image starts below the end of the page.
function Wordmark() {
  const [ref, seen] = useSeen(0.5);
  const start = { opacity: 0, y: 56 };
  return (
    <div ref={ref} className="wordmark">
      <motion.img src="/img/wordmark.webp" alt="" initial={start} animate={seen ? { opacity: 1, y: 0 } : start} transition={tween} />
    </div>
  );
}

export default function Footer() {
  const up = { from: { y: 56 } };
  return (
    <>
      <Newsletter />
      <footer className="footer">
        <Marquee />
        <div className="footer-cols">
          <Reveal className="footer-brand" {...up}>
            <img src="/img/logo.webp" alt="Fitness" />
            <p>{footer.text}</p>
            <a href="#pricing">{footer.cta}</a>
          </Reveal>
          <Reveal className="footer-col" {...up}>
            <h4>Navigate</h4>
            {footer.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </Reveal>
          <Reveal className="footer-col" {...up}>
            <h4>Get in touch</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            <span>{site.city}</span>
            <div className="footer-social">
              {site.socials.map(([label, name, url]) => (url
                ? <a key={name} href={url} aria-label={name} target="_blank" rel="noreferrer">{label}</a>
                : <span key={name}>{label}</span>))}
            </div>
          </Reveal>
        </div>
        <Wordmark />
      </footer>
    </>
  );
}
