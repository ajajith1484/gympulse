import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { features, hero, pricing, trainer, trusted } from '../data/site.js';
import { Button, Check, Reveal, RoundCheck, Words, spring } from './ui.jsx';

export function Numbers() {
  return (
    <section className="kpi">
      <div className="kpi-text">
        <Words text={trusted.title} className="display" />
        <Reveal as="p" className="lead" from={{ y: 10 }} transition={spring}>{trusted.text}</Reveal>
      </div>
      <Reveal className="kpi-card" from={{ x: 150 }} transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}>
        {trusted.numbers.map(([n, label]) => (
          <div className="kpi-item" key={label}><strong>{n}</strong><span>{label}</span></div>
        ))}
        <img src="/img/dots.webp" alt="" />
      </Reveal>
    </section>
  );
}

function Card({ icon, title, text }) {
  return (
    <article className="card">
      <div className="card-icon">
        <img src={`/img/icon-${icon}.svg`} alt="" />
        <img src={`/img/icon-${icon}-hover.svg`} alt="" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export function Features() {
  return (
    <section className="features" id="services">
      <div className="head">
        <Words text={features.title} className="title title-features" />
        <p className="lead">{features.text}</p>
      </div>
      <Reveal className="cards" from={{ opacity: 1, y: 97 }} transition={{ duration: 0.4, ease: [0.8, 0, 0.3, 0.94] }}>
        {features.cards.map((c) => <Card key={c.title} {...c} />)}
      </Reveal>
    </section>
  );
}

function Points({ items }) {
  return <ul className="points">{items.map((p) => <li key={p}><Check /><span>{p}</span></li>)}</ul>;
}

export function Trainer() {
  return (
    <section className="trainer" id="about">
      <div className="head">
        <Words text={trainer.title} className="title title-trainer" />
        <p className="lead">{trainer.text}</p>
      </div>
      <div className="trainer-row">
        <Reveal className="coach" from={{ x: -150 }}>
          <div className="coach-card">
            <h3>{trainer.card.title}</h3>
            <Points items={trainer.card.points} />
          </div>
        </Reveal>
        <Reveal className="stats" from={{ x: 150 }}>
          <div className="stats-head">
            <Words as="h3" text={trainer.stat} />
            <p>{trainer.rating}</p>
          </div>
          {trainer.pills.map((p) => <div className="pill" key={p}><RoundCheck /><span>{p}</span></div>)}
        </Reveal>
      </div>
    </section>
  );
}

const User = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="8" cy="6" r="4" /><path d="M2 13.5C3.21063 11.4081 5.40937 10 8 10C10.5906 10 12.7894 11.4081 14 13.5" />
  </svg>
);

const Star = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
    <path d="M14.9997 8.00016C15.0013 8.20524 14.9389 8.40573 14.8213 8.57374C14.7037 8.74176 14.5367 8.86896 14.3434 8.93766L10.3784 10.3795L8.93717 14.3439C8.86613 14.5353 8.73823 14.7003 8.57064 14.8169C8.40305 14.9334 8.20381 14.9959 7.99967 14.9959C7.79554 14.9959 7.59629 14.9334 7.4287 14.8169C7.26111 14.7003 7.13321 14.5353 7.06217 14.3439L5.62092 10.3789L1.65592 8.93766C1.46454 8.86662 1.29949 8.73872 1.18294 8.57113C1.06638 8.40354 1.00391 8.20429 1.00391 8.00016C1.00391 7.79602 1.06638 7.59678 1.18294 7.42919C1.29949 7.2616 1.46454 7.1337 1.65592 7.06266L5.62092 5.62141L7.06217 1.65641C7.13321 1.46503 7.26111 1.29998 7.4287 1.18342C7.59629 1.06687 7.79554 1.00439 7.99967 1.00439C8.20381 1.00439 8.40305 1.06687 8.57064 1.18342C8.73823 1.29998 8.86613 1.46503 8.93717 1.65641L10.379 5.62141L14.3434 7.06266C14.5367 7.13136 14.7037 7.25856 14.8213 7.42658C14.9389 7.59459 15.0013 7.79508 14.9997 8.00016Z" />
  </svg>
);

function Plan({ id, name, price, points }) {
  const pro = id === 'pro';
  const body = (
    <>
      <div className="plan-top">
        <div className="plan-icon"><img src={`/img/plan-${id}.webp`} alt="" /></div>
        <h3>{name}</h3>
        <p className="plan-price">{price}</p>
        <span className="plan-user"><User />Per User</span>
      </div>
      <div className="plan-line" />
      <Points items={points} />
      <div className="plan-end">
        <Button variant={pro ? 'large' : 'white'} className={pro ? '' : 'btn-wide'}>{hero.cta}</Button>
        <p>{pricing.note}</p>
      </div>
    </>
  );
  if (!pro) return <article className={`plan plan-${id}`}>{body}</article>;
  return (
    <article className="plan-pro">
      <div className="plan-badge"><i />{pricing.badge}<Star /></div>
      <div className="plan">{body}</div>
    </article>
  );
}

export function Pricing() {
  return (
    <section className="price" id="pricing">
      <img className="price-dots" src="/img/price-dots.png" alt="" />
      <img className="red-left" src="/img/red-left.webp" alt="" />
      <img className="red-right" src="/img/red-right.webp" alt="" />
      <div className="price-inner">
        <div className="head">
          <Words text={pricing.title} className="title title-price" />
          <p className="lead">{pricing.text}</p>
        </div>
        <Reveal className="plans" from={{ y: 150 }}>
          {pricing.plans.map((p) => <Plan key={p.id} {...p} />)}
        </Reveal>
      </div>
    </section>
  );
}

function Photo({ small }) {
  return (
    <div className={small ? 'photo photo-small' : 'photo'}>
      <img className="photo-img" src="/img/gallery.webp" alt="Coach training a member with battle ropes" loading="lazy" />
      <img className="photo-dots" src="/img/gallery-dots.png" alt="" loading="lazy" />
      <img className="photo-shade" src="/img/gallery-shade.png" alt="" loading="lazy" />
    </div>
  );
}

// The strip slides sideways while the section crosses the middle of the screen.
export function Results() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const target = useTransform(scrollYProgress, [0, 1], [512, -1126]);
  const x = useSpring(target, { stiffness: 500, damping: 60, mass: 1 });
  const card = features.cards[0];
  return (
    <section className="results" ref={ref}>
      <div className="results-main">
        <div className="results-head">
          <Words text={trusted.title} className="display" />
          <Reveal as="p" className="lead" from={{ y: 10 }} transition={spring}>{trusted.text}</Reveal>
        </div>
        <motion.div className="strip" style={{ x }}>
          <div className="strip-col"><Photo /></div>
          <div className="strip-col"><Card {...card} /><Photo small /></div>
          <Photo />
          <div className="strip-col"><Photo small /><Card {...card} /></div>
        </motion.div>
      </div>
    </section>
  );
}
