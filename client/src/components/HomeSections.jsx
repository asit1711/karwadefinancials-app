import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight, FiFileText, FiMessageCircle, FiPlus, FiRefreshCw, FiUserCheck } from 'react-icons/fi';
import { Counter, Reveal, SectionHead, WordReveal } from './ui';
import { faqs, partners, services, site } from '../data/site';

/** Partner logos drifting past in a loop. */
export function Partners() {
  const row = [...partners, ...partners];
  return (
    <section className="partners" id="partners">
      <div className="container">
        <p className="partners-label">Insurers and fund houses we work with</p>
      </div>
      <div className="marquee" aria-label={partners.map((p) => p.name).join(', ')}>
        <div className="marquee-track">
          {row.map((p, i) => (
            <div className="marquee-item" key={i} aria-hidden={i >= partners.length}>
              <img src={p.logo} alt={i < partners.length ? p.name : ''} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  const years = new Date().getFullYear() - site.since;
  const items = [
    { to: years, suffix: '', label: 'Years advising families' },
    { to: 50000, suffix: '+', label: 'Clients served' },
    { to: services.length, suffix: '', label: 'Services under one roof' },
    { to: partners.length, suffix: '', label: 'Partner institutions' },
  ];
  return (
    <section className="stats">
      <div className="container stats-grid">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={0.08 * i} className="stat">
            <strong><Counter to={s.to} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Bento grid of reasons, with the office photo drifting inside its tile on scroll. */
export function WhyUs() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%']);

  return (
    <section className="why">
      <div className="container">
        <SectionHead
          eyebrow="Why Karwade"
          title="An advisor, not an app."
          text="Apps sell you products. We sit across the table, learn what you are saving for, and stay with you for decades."
        />
        <div className="bento">
          <Reveal className="bento-tile bento-photo">
            <div className="bento-photo-frame" ref={ref}>
              <motion.img src="/office-meeting.jpg" alt="An advisor meeting clients at the Karwade Financial office" style={{ y: imgY }} />
            </div>
            <div className="bento-photo-caption">
              <strong>Face to face, in Sadar</strong>
              <span>Walk in, sit down, ask anything.</span>
            </div>
          </Reveal>

          <Reveal className="bento-tile bento-dark" delay={0.08}>
            <FiUserCheck className="bento-icon" aria-hidden="true" />
            <h3>One advisor for everything</h3>
            <p>Investments and insurance planned together, so nothing overlaps and nothing is missed.</p>
          </Reveal>

          <Reveal className="bento-tile bento-lime" delay={0.14}>
            <span className="bento-number tabular">{new Date().getFullYear() - site.since}</span>
            <h3>years in one city</h3>
            <p>Since {site.since}. Long enough to see plans through to the day they pay out.</p>
          </Reveal>

          <Reveal className="bento-tile" delay={0.1}>
            <FiFileText className="bento-icon" aria-hidden="true" />
            <h3>Paperwork handled</h3>
            <p>KYC, proposal forms, renewals and nominations. We prepare them, you sign.</p>
          </Reveal>

          <Reveal className="bento-tile" delay={0.16}>
            <FiRefreshCw className="bento-icon" aria-hidden="true" />
            <h3>A review every year</h3>
            <p>Markets move and lives change. Your plan gets checked and adjusted annually.</p>
          </Reveal>

          <Reveal className="bento-tile bento-wide" delay={0.2}>
            <div>
              <h3>There when you claim</h3>
              <p>Selling a policy is the easy part. We fill the forms and follow up with the insurer until the money arrives.</p>
            </div>
            <Link to="/about" className="btn btn-dark btn-sm">About us <FiArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const processSteps = [
  ['Book a free call', 'Pick a time that suits you, at our office or on the phone. Thirty minutes, no charge.'],
  ['We learn your picture', 'Income, family, loans, existing policies and what you want the money to do.'],
  ['You get a written plan', 'Which funds, how much cover and why, in plain language you can take home.'],
  ['We set it up and stay', 'Forms, KYC and payments done with you, then a review every year after.'],
];

/** Timeline whose line draws itself as you scroll through it. */
export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="process">
      <div className="container process-layout">
        <div className="process-intro">
          <SectionHead eyebrow="Getting started" title="From first call to a working plan." />
          <Reveal delay={0.2}>
            <Link to="/contact" className="btn btn-dark">Book your free call <FiArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
        </div>
        <ol className="timeline" ref={ref}>
          <span className="timeline-rail" aria-hidden="true"><motion.span style={{ scaleY: line }} /></span>
          {processSteps.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={0.05 * i}>
              <span className="timeline-dot tabular">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq">
      <div className="container faq-layout">
        <SectionHead eyebrow="Questions" title="What people ask first." />
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={0.04 * i} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true"><FiPlus /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="faq-answer"
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Closing panel that grows to full width as it scrolls into view. */
export function Cta() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [36, 36] : [72, 36]);

  return (
    <section className="cta" ref={ref}>
      <div className="container">
        <motion.div className="cta-panel" style={{ scale, borderRadius: radius }}>
          <WordReveal text="Thirty minutes. No charge. No obligation." className="cta-title" />
          <p>Bring your policies and statements. You will leave knowing exactly where you stand.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-dark">Book a free consultation <FiArrowUpRight aria-hidden="true" /></Link>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
              <FiMessageCircle aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
