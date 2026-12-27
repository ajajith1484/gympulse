import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export const ease = [0.44, 0, 0.56, 1];
export const tween = { duration: 0.4, ease };
export const spring = { type: 'spring', bounce: 0.2, duration: 0.7, delay: 0.4 };

const steps = Array.from({ length: 101 }, (_, i) => i / 100);

// True once `amount` of the element (or of the screen, when the element is taller) is visible.
export function useSeen(amount = 0.5, once = true) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      const h = e.boundingClientRect.height;
      const on = e.isIntersecting && (!h || e.intersectionRect.height / Math.min(h, window.innerHeight) >= amount);
      if (on) {
        setSeen(true);
        if (once) io.disconnect();
      } else if (!once) setSeen(false);
    }, { threshold: steps });
    io.observe(el);
    return () => io.disconnect();
  }, [amount, once]);
  return [ref, seen];
}

export function Reveal({ as = 'div', from, transition = tween, once = true, ...rest }) {
  const [ref, seen] = useSeen(0.5, once);
  const Tag = motion[as];
  const start = { opacity: 0, x: 0, y: 0, ...from };
  return <Tag ref={ref} initial={start} animate={seen ? { opacity: 1, x: 0, y: 0 } : start} transition={transition} {...rest} />;
}

// Words rise in one after another. The empty words around the red one keep the original's line offsets.
export function Words({ as: Tag = 'h2', text, className }) {
  const [ref, seen] = useSeen(0);
  const words = typeof text === 'string' ? text.split(' ') : text;
  return (
    <Tag ref={ref} className={className} aria-label={words.map((w) => w.red ?? w).join(' ')}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          {w.red && <span className="word" />}
          <motion.span
            className={w.red ? 'word red' : 'word'}
            initial={{ opacity: 0.001, y: 10 }}
            animate={seen ? { opacity: 1, y: 0 } : undefined}
            transition={{ type: 'spring', bounce: 0, duration: 0.4, delay: i * 0.075 }}
          >
            {w.red ?? w}
          </motion.span>
          {w.red && <span className="word" />}{' '}
          {w.red && <span className="word word-end" />}{w.red && ' '}
        </span>
      ))}
    </Tag>
  );
}

const dots = [[1, 1], [3, 3], [5, 5], [3, 7], [1, 9]];

export function Button({ children, variant = 'small', href = '#pricing', className = '' }) {
  const red = variant !== 'white';
  return (
    <a href={href} className={`btn btn-${variant} ${className}`}>
      <span className="btn-label">{children}</span>
      {red && (
        <svg className="btn-arrow" width="6" height="10" viewBox="0 0 6 10" fill="#fff" aria-hidden="true">
          {dots.map(([x, y]) => <circle key={y} cx={x} cy={y} r="1" />)}
        </svg>
      )}
      <img className="btn-dots" src="/img/dots.webp" alt="" />
      {red && <img className="btn-glow-a" src="/img/glow-a.webp" alt="" />}
      {red && <img className="btn-glow-b" src="/img/glow-b.webp" alt="" />}
    </a>
  );
}

export function Check() {
  return (
    <svg className="check" width="21" height="21" viewBox="-1 -1 21 21" fill="none" aria-hidden="true">
      <rect width="19" height="19" rx="6" fill="url(#check-green)" fillOpacity="0.8" />
      <path d="M5.71875 10.1875L8.125 12.5938L13.625 7.09375" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RoundCheck() {
  return (
    <svg width="37" height="37" viewBox="0 0 37 37" fill="none" aria-hidden="true">
      <circle cx="18.5" cy="18.5" r="18.5" fill="#fff" />
      <circle cx="18.5" cy="18.5" r="9.5" fill="url(#check-green)" />
      <path d="M14.719 19.188L17.125 21.594L22.625 16.094" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Gradients() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="check-green" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#26F906" />
          <stop offset="1" stopColor="#1BAE04" />
        </linearGradient>
      </defs>
    </svg>
  );
}
