import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHead } from './ui';
import { DOW, MON, faqs, nextOpenDays, partners, services, site } from '../data/site';

/** The next six open days, each a way into the booking form. */
export function Days() {
  const days = useMemo(nextOpenDays, []);
  return (
    <section className="band">
      <div className="container days">
        <div className="days-head">
          <h2>Next free meeting days</h2>
          <p className="lead">Pick a day. We call to confirm the time.</p>
        </div>
        <ul className="days-list">
          {days.map((d, i) => (
            <li key={d.toISOString()}>
              <Link to={`/contact?day=${i}`} className="day">
                <span>{DOW[d.getDay()]}</span>
                <strong className="num">{d.getDate()}</strong>
                <span>{MON[d.getMonth()]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The insurers and fund houses, as one row of the client's own logos. */
export function Partners() {
  return (
    <figure className="partners" id="partners">
      <ul>
        {partners.map((p) => (
          <li key={p.name}><img src={p.logo} alt={p.name} width="160" height="48" /></li>
        ))}
      </ul>
      <figcaption>Insurers and fund houses we work with</figcaption>
    </figure>
  );
}

export function Stats() {
  const years = new Date().getFullYear() - site.since;
  const items = [
    [String(years), 'Years advising families'],
    ['50,000+', 'Clients served'],
    [String(services.length), 'Services under one roof'],
    [String(partners.length), 'Partner institutions'],
  ];
  return (
    <section className="section section--s">
      <div className="container">
        <dl className="figures">
          {items.map(([value, label]) => (
            <div key={label}>
              <dd className="num">{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const reasons = [
  ['Face to face, in Sadar', 'Walk in, sit down, ask anything.'],
  ['One advisor for everything', 'Investments and insurance planned together, so nothing overlaps and nothing is missed.'],
  ['Paperwork handled', 'KYC, proposal forms, renewals and nominations. We prepare them, you sign.'],
  ['A review every year', 'Markets move and lives change. Your plan gets checked and adjusted annually.'],
  ['There when you claim', 'Selling a policy is the easy part. We fill the forms and follow up with the insurer until the money arrives.'],
];

export function WhyUs() {
  const years = new Date().getFullYear() - site.since;
  return (
    <section className="section why">
      <div className="container">
        <div className="why-grid">
          <div className="why-head">
            <h2>An advisor, not an app.</h2>
            <p className="lead">Apps sell you products. We sit across the table, learn what you are saving for, and stay with you for decades.</p>
            <p className="why-years"><strong className="num">{years}</strong> years in one city. Since {site.since}, long enough to see plans through to the day they pay out.</p>
            <Link to="/about" className="link">About us</Link>
          </div>
          <dl className="ruled why-rows">
            {reasons.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
        <Partners />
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

export function Process() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead split title="From first call to a working plan.">
          <Link to="/contact" className="link">Book your free call</Link>
        </SectionHead>
        <ol className="steps">
          {processSteps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq">
      <div className="container faq-grid">
        <h2>What people ask first.</h2>
        <div className="ruled faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="faq-item">
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <span className="faq-mark" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                <p id={`faq-${i}`} hidden={!isOpen}>{f.a}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** The close: hours, the address and the booking again. */
export function Cta() {
  return (
    <section className="band band--indigo close">
      <div className="container close-grid">
        <div>
          <h2>Thirty minutes. No charge. No obligation.</h2>
          <p className="lead">Bring your policies and statements. You will leave knowing exactly where you stand.</p>
          <div className="actions">
            <Link to="/contact" className="btn">Book a free consultation</Link>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="link">WhatsApp us</a>
          </div>
        </div>
        <div className="close-facts">
          <dl className="ruled">
            {site.hours.map(([d, h]) => (
              <div key={d}><dt>{d}</dt><dd className="num">{h}</dd></div>
            ))}
          </dl>
          <address>{site.addressLines.join(', ')}</address>
        </div>
      </div>
    </section>
  );
}
