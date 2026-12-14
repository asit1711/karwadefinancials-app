import { useEffect, useRef, useState } from 'react';
import { SectionHead } from './ui';

const steps = [
  { key: 'grow', title: 'Grow', head: 'Put your savings to work', text: 'A monthly SIP in the right mix of funds, sized to your income and raised as you earn more.' },
  { key: 'protect', title: 'Protect', head: 'Cover what could undo it', text: 'Term life, health and general insurance, so one bad year cannot wipe out ten good ones.' },
  { key: 'plan', title: 'Plan', head: 'Give every rupee a job', text: 'College fees, a home, retirement. Each goal gets a date, a target and a monthly number.' },
  { key: 'review', title: 'Review', head: 'Check in every year', text: 'We sit down once a year, rebalance, renew, and handle the paperwork when you claim.' },
];

const bars = [22, 30, 38, 49, 60, 74, 88, 100];
const sheets = {
  protect: { caption: 'A sample cover sheet', rows: [['Term life', '₹1 Cr'], ['Family health', '₹10 L'], ['Car and home', 'Active']] },
  plan: { caption: 'A sample goal sheet, share funded so far', rows: [['Child’s education', '62%'], ['Retirement', '38%'], ['A home of your own', '81%']] },
  review: { caption: 'What a yearly review settles', rows: [['Portfolio rebalanced', 'Done'], ['Policies renewed on time', 'Done'], ['Nominees updated', 'Done'], ['Claim paperwork handled', 'Done']] },
};

/** The sheet that goes with one layer of the plan, ruled like a ledger page. */
function Sheet({ step }) {
  if (step === 'grow') {
    return (
      <figure className="sheet">
        <svg className="sheet-bars" viewBox="0 0 320 200" role="img" aria-label="Chart of a portfolio growing each year from year one to year eight, an illustration">
          <path className="chart-grid" d="M0 199.5H320M0 100H320M0 0.5H320" />
          {bars.map((h, i) => (
            <rect key={h} className={i === bars.length - 1 ? 'chart-bar chart-bar--key' : 'chart-bar'} x={i * 40 + 6} y={200 - h * 2} width="28" height={h * 2} />
          ))}
        </svg>
        <figcaption>Portfolio value, year 1 to year 8. An illustration, returns are not guaranteed.</figcaption>
      </figure>
    );
  }
  const { caption, rows } = sheets[step];
  return (
    <figure className="sheet">
      <dl className="ruled sheet-rows">
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd className="num">{value}</dd></div>
        ))}
      </dl>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** One sheet held in place while the four layers scroll past it. */
export default function Story() {
  const [active, setActive] = useState(steps[0].key);
  const list = useRef(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll('li') ?? [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.step); }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section section--l layers">
      <div className="container">
        <SectionHead title="One plan, built in four layers." />
        <div className="layers-grid">
          <div className="layers-pin" aria-hidden="true">
            <Sheet step={active} />
          </div>
          <ol className="layers-steps" ref={list}>
            {steps.map((s) => (
              <li key={s.key} data-step={s.key} className={active === s.key ? 'is-on' : ''}>
                <p className="layers-title">{s.title}</p>
                <h3>{s.head}</h3>
                <p>{s.text}</p>
                <div className="layers-inline"><Sheet step={s.key} /></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
