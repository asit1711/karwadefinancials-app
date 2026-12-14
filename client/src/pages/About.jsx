import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiEye, FiMessageSquare, FiShield } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import { Cta, Partners, Process, Stats } from '../components/HomeSections';
import { Reveal, SectionHead } from '../components/ui';
import { site } from '../data/site';

const values = [
  [FiEye, 'Advice before products', 'We start with your goals and what you already hold. If you do not need a new policy, we say so.'],
  [FiMessageSquare, 'Plain language', 'Every fund and policy explained in words you can repeat to your family: what it costs, what it pays, what can go wrong.'],
  [FiShield, 'Present at claim time', 'We handle the forms and follow up with the insurer when you need the money most.'],
];

export default function About() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const years = new Date().getFullYear() - site.since;

  return (
    <main>
      <PageHero
        eyebrow="About us"
        title={`${years} years. One city. One promise.`}
        text="Financial advice works best when the person giving it will still be there in twenty years."
      />

      <section className="about-story" ref={ref}>
        <div className="container about-layout">
          <motion.div className="about-photo" style={{ y }}>
            <img src="/advisor.jpg" alt="The founder of Karwade Financial" loading="lazy" />
            <div className="about-photo-badge">
              <strong>Since {site.since}</strong>
              <span>Founder, {site.name}</span>
            </div>
          </motion.div>
          <div>
            <SectionHead eyebrow="Our story" title="Started as a family agency. Still run like one." />
            <Reveal delay={0.1}>
              <p className="prose">
                {site.name} opened in Nagpur in {site.since} with a simple idea: sit with each family, understand what
                they are working towards, and recommend only what helps them get there.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="prose">
                Today that covers mutual funds, LIC, health and general insurance, and planning for retirement,
                education and tax. The way we work has not changed. We meet you in person, explain every
                recommendation, and pick up the phone when you need to make a claim.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="values">
        <div className="container">
          <SectionHead center eyebrow="How we work" title="Three promises we keep." />
          <div className="values-grid">
            {values.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={0.08 * i} className="value-card">
                <span className="rail-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Partners />
      <Process />
      <Cta />
    </main>
  );
}
