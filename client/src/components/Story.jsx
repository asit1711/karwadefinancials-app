import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { FiCheck, FiHeart, FiShield, FiUmbrella } from 'react-icons/fi';
import { Reveal, SectionHead } from './ui';
import useMediaQuery from '../hooks/useMediaQuery';

const steps = [
  { key: 'grow', n: '01', title: 'Grow', head: 'Put your savings to work', text: 'A monthly SIP in the right mix of funds, sized to your income and raised as you earn more.' },
  { key: 'protect', n: '02', title: 'Protect', head: 'Cover what could undo it', text: 'Term life, health and general insurance, so one bad year cannot wipe out ten good ones.' },
  { key: 'plan', n: '03', title: 'Plan', head: 'Give every rupee a job', text: 'College fees, a home, retirement. Each goal gets a date, a target and a monthly number.' },
  { key: 'review', n: '04', title: 'Review', head: 'Check in every year', text: 'We sit down once a year, rebalance, renew, and handle the paperwork when you claim.' },
];

const bars = [22, 30, 38, 49, 60, 74, 88, 100];
const goals = [
  ['Child’s education', 62],
  ['Retirement', 38],
  ['A home of your own', 81],
];
const covers = [
  [FiShield, 'Term life', '₹1 Cr'],
  [FiHeart, 'Family health', '₹10 L'],
  [FiUmbrella, 'Car & home', 'Active'],
];
const checklist = ['Portfolio rebalanced', 'Policies renewed on time', 'Nominees updated', 'Claim paperwork handled'];

function Visual({ step }) {
  if (step === 'grow') {
    return (
      <div className="sv sv-grow">
        <div className="sv-head"><small>Portfolio value</small><strong>Year 1 to year 8</strong></div>
        <div className="sv-bars">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (step === 'protect') {
    return (
      <div className="sv sv-list">
        {covers.map(([Icon, label, value], i) => (
          <motion.div
            className="sv-item"
            key={label}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
          >
            <span className="sv-icon"><Icon aria-hidden="true" /></span>
            <span>{label}</span>
            <strong>{value}</strong>
          </motion.div>
        ))}
      </div>
    );
  }
  if (step === 'plan') {
    return (
      <div className="sv sv-goals">
        {goals.map(([label, pct], i) => (
          <div className="sv-goal" key={label}>
            <div><span>{label}</span><strong>{pct}%</strong></div>
            <div className="sv-track">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="sv sv-list">
      {checklist.map((label, i) => (
        <motion.div
          className="sv-item"
          key={label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 * i }}
        >
          <span className="sv-check"><FiCheck aria-hidden="true" /></span>
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}

/** Desktop: the section pins while scrolling steps through the four stages. */
function PinnedStory() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))));
  });

  const step = steps[active];

  return (
    <div className="story-pin" ref={ref} style={{ height: `${steps.length * 85}vh` }}>
      <div className="story-sticky">
        <div className="container story-layout">
          <div className="story-left">
            <span className="eyebrow">How it works</span>
            <h2 className="h2">One plan, built in four layers.</h2>
            <ol className="story-steps">
              <motion.span className="story-line" style={{ scaleY: line }} aria-hidden="true" />
              {steps.map((s, i) => (
                <li key={s.key} className={i === active ? 'is-active' : i < active ? 'is-done' : ''}>
                  <span className="story-n">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="story-right">
            <div className="story-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.key}
                  className="story-panel-inner"
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="story-big" aria-hidden="true">{step.n}</span>
                  <h3>{step.head}</h3>
                  <Visual step={step.key} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phones and reduced motion: the same four stages as a simple stack. */
function StackedStory() {
  return (
    <div className="container story-stack">
      <SectionHead dark eyebrow="How it works" title="One plan, built in four layers." />
      {steps.map((s) => (
        <Reveal key={s.key} className="story-panel story-panel-stacked">
          <div className="story-panel-inner">
            <span className="story-n">{s.n} · {s.title}</span>
            <h3>{s.head}</h3>
            <p>{s.text}</p>
            <Visual step={s.key} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Story() {
  const desktop = useMediaQuery('(min-width: 980px)');
  const reduce = useReducedMotion();
  return <section className="story">{desktop && !reduce ? <PinnedStory /> : <StackedStory />}</section>;
}
