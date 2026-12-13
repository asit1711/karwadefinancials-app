import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Reveals a headline one word at a time. */
export function WordReveal({ text, className, as = 'h2', delay = 0 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span className="word-mask" key={i} aria-hidden="true">
          <motion.span
            className="word"
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.75, ease } } }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Counts up to `to` when it scrolls into view. */
export function Counter({ to, suffix = '', prefix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function SectionHead({ eyebrow, title, text, dark = false, center = false }) {
  return (
    <div className={`section-head${center ? ' center' : ''}${dark ? ' on-dark' : ''}`}>
      {eyebrow && (
        <Reveal y={12}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <WordReveal text={title} className="h2" />
      {text && (
        <Reveal delay={0.15}>
          <p className="lead">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
