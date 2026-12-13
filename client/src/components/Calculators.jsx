import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { Reveal, SectionHead } from './ui';
import { formatINR } from '../data/site';

function Slider({ id, label, value, display, min, max, step, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="field-range">
      <div className="field-range-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="tabular">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--pct': `${pct}%` }}
      />
    </div>
  );
}

const sipValue = (monthly, months, rate) => {
  if (months === 0) return 0;
  const i = rate / 1200;
  return monthly * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
};

function SipCalc() {
  const [amt, setAmt] = useState(10000);
  const [yrs, setYrs] = useState(15);
  const [ret, setRet] = useState(12);

  const { total, invested, valuePath, areaPath, investPath } = useMemo(() => {
    const end = sipValue(amt, yrs * 12, ret);
    const X = (y) => 8 + (y / yrs) * 584;
    const Y = (v) => 228 - (v / end) * 210;
    let value = '';
    let invest = '';
    for (let y = 0; y <= yrs; y += 1) {
      value += `${y ? 'L' : 'M'}${X(y).toFixed(1)} ${Y(sipValue(amt, y * 12, ret)).toFixed(1)}`;
      invest += `${y ? 'L' : 'M'}${X(y).toFixed(1)} ${Y(amt * 12 * y).toFixed(1)}`;
    }
    return { total: end, invested: amt * 12 * yrs, valuePath: value, investPath: invest, areaPath: `${value}L592 228L8 228Z` };
  }, [amt, yrs, ret]);

  return (
    <div className="calc-grid">
      <div className="calc-controls">
        <Slider id="sip-amt" label="Monthly investment" value={amt} display={`₹${amt.toLocaleString('en-IN')}`} min={500} max={100000} step={500} onChange={setAmt} />
        <Slider id="sip-yrs" label="Time period" value={yrs} display={`${yrs} ${yrs === 1 ? 'year' : 'years'}`} min={1} max={35} step={1} onChange={setYrs} />
        <Slider id="sip-ret" label="Expected yearly return" value={ret} display={`${ret}%`} min={4} max={18} step={0.5} onChange={setRet} />
        <p className="calc-note">An illustration, not a promise. Mutual fund returns are not guaranteed and the return above is your assumption.</p>
      </div>
      <div className="calc-result">
        <div className="calc-figures">
          <div><small>You invest</small><strong className="tabular">{formatINR(invested)}</strong></div>
          <div><small>Estimated growth</small><strong className="tabular">{formatINR(total - invested)}</strong></div>
          <div className="is-key"><small>Value at the end</small><strong className="tabular">{formatINR(total)}</strong></div>
        </div>
        <svg viewBox="0 0 600 236" className="calc-chart" role="img" aria-label="Chart of amount invested against estimated value over time">
          <defs>
            <linearGradient id="calcFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c8f56a" stopOpacity="0.4" />
              <stop offset="1" stopColor="#c8f56a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M8 18H592M8 88H592M8 158H592M8 228H592" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
          <path d={areaPath} fill="url(#calcFill)" />
          <path d={investPath} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeDasharray="6 7" />
          <path d={valuePath} fill="none" stroke="#c8f56a" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div className="calc-axis"><span>Today</span><span>Year {yrs}</span></div>
        <div className="hv-legend">
          <span><i className="lg-lime" /> Estimated value</span>
          <span><i className="lg-dash" /> Amount invested</span>
        </div>
      </div>
    </div>
  );
}

const goalPresets = [
  ['Child’s education', 2000000, 12],
  ['Retirement', 10000000, 20],
  ['A home', 5000000, 8],
  ['A wedding', 1500000, 10],
];

function GoalCalc() {
  const [goal, setGoal] = useState(0);
  const [cost, setCost] = useState(2000000);
  const [yrs, setYrs] = useState(12);
  const [ret, setRet] = useState(12);

  const future = cost * Math.pow(1.06, yrs);
  const i = ret / 1200;
  const n = yrs * 12;
  const sip = (future * i) / ((Math.pow(1 + i, n) - 1) * (1 + i));
  const paid = sip * n;

  const rows = [
    ['Cost today', formatINR(cost), (cost / future) * 100, 'bar-muted'],
    ['What you put in', formatINR(paid), Math.min(100, (paid / future) * 100), 'bar-soft'],
    ['Cost when you need it', formatINR(future), 100, 'bar-lime'],
  ];

  return (
    <div className="calc-grid">
      <div className="calc-controls">
        <div className="chips" role="group" aria-label="Goal">
          {goalPresets.map(([label, c, y], idx) => (
            <button
              key={label}
              type="button"
              className={`chip${goal === idx ? ' is-on' : ''}`}
              aria-pressed={goal === idx}
              onClick={() => { setGoal(idx); setCost(c); setYrs(y); }}
            >
              {label}
            </button>
          ))}
        </div>
        <Slider id="goal-cost" label="What it costs today" value={cost} display={formatINR(cost)} min={100000} max={30000000} step={100000} onChange={setCost} />
        <Slider id="goal-yrs" label="Years until you need it" value={yrs} display={`${yrs} ${yrs === 1 ? 'year' : 'years'}`} min={1} max={30} step={1} onChange={setYrs} />
        <Slider id="goal-ret" label="Expected yearly return" value={ret} display={`${ret}%`} min={6} max={15} step={0.5} onChange={setRet} />
        <p className="calc-note">Assumes prices rise 6% a year. An illustration only; returns are not guaranteed.</p>
      </div>
      <div className="calc-result">
        <div className="calc-hero-figure">
          <small>Invest every month</small>
          <strong className="tabular">₹{(Math.round(sip / 100) * 100).toLocaleString('en-IN')}</strong>
        </div>
        <div className="calc-bars">
          {rows.map(([label, val, pct, cls]) => (
            <div key={label}>
              <div className="calc-bar-head"><span>{label}</span><span className="tabular">{val}</span></div>
              <div className="calc-bar-track"><span className={cls} style={{ width: `${pct}%` }} /></div>
            </div>
          ))}
        </div>
        <p className="calc-explain">
          Growth covers the gap of <strong>{formatINR(Math.max(0, future - paid))}</strong> between what you put in
          and what the goal will cost.
        </p>
      </div>
    </div>
  );
}

function CoverCalc() {
  const [age, setAge] = useState(35);
  const [income, setIncome] = useState(1000000);
  const [loans, setLoans] = useState(2000000);
  const [have, setHave] = useState(2500000);

  const mult = age < 35 ? 15 : age < 45 ? 12 : age < 55 ? 10 : 6;
  const need = income * mult + loans;
  const gap = Math.max(0, need - have);
  const pct = Math.min(100, Math.round((have / need) * 100));
  const R = 84;
  const C = 2 * Math.PI * R;

  return (
    <div className="calc-grid">
      <div className="calc-controls">
        <Slider id="cov-age" label="Your age" value={age} display={`${age}`} min={21} max={60} step={1} onChange={setAge} />
        <Slider id="cov-inc" label="Yearly income" value={income} display={formatINR(income)} min={200000} max={5000000} step={50000} onChange={setIncome} />
        <Slider id="cov-loan" label="Loans still to repay" value={loans} display={formatINR(loans)} min={0} max={10000000} step={100000} onChange={setLoans} />
        <Slider id="cov-have" label="Life cover you already have" value={have} display={formatINR(have)} min={0} max={30000000} step={500000} onChange={setHave} />
        <p className="calc-note">A rule of thumb: {mult} times yearly income at your age, plus loans. Your real need depends on your family and savings.</p>
      </div>
      <div className="calc-result calc-result-cover">
        <div className="gauge">
          <svg viewBox="0 0 200 200" role="img" aria-label={`${pct}% of the suggested cover is in place`}>
            <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="16" />
            <circle
              cx="100" cy="100" r={R} fill="none" stroke="#c8f56a" strokeWidth="16" strokeLinecap="round"
              transform="rotate(-90 100 100)"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - pct / 100)}
              style={{ transition: 'stroke-dashoffset .5s cubic-bezier(.22,1,.36,1)' }}
            />
          </svg>
          <div className="gauge-label"><strong className="tabular">{pct}%</strong><small>covered</small></div>
        </div>
        <div className="calc-figures calc-figures-stack">
          <div className="is-key"><small>Suggested life cover</small><strong className="tabular">{formatINR(need)}</strong></div>
          <div><small>You have</small><strong className="tabular">{formatINR(have)}</strong></div>
          <div><small>Gap</small><strong className="tabular">{formatINR(gap)}</strong></div>
        </div>
        <p className="calc-explain">
          {gap === 0
            ? 'By this rule of thumb your family is covered. It is still worth checking the policies are the right kind.'
            : 'A term plan is usually the lowest-cost way to close a gap like this.'}
        </p>
      </div>
    </div>
  );
}

const tabs = [
  { id: 'sip', label: 'SIP growth', Comp: SipCalc, cta: 'Start this SIP with us' },
  { id: 'goal', label: 'Goal planner', Comp: GoalCalc, cta: 'Plan this goal with us' },
  { id: 'cover', label: 'Life cover check', Comp: CoverCalc, cta: 'Review my cover' },
];

export default function Calculators() {
  const [tab, setTab] = useState('sip');
  const current = tabs.find((t) => t.id === tab);
  const Comp = current.Comp;

  return (
    <section className="calcs" id="calculators">
      <div className="container">
        <SectionHead
          dark
          center
          eyebrow="Try it yourself"
          title="Run the numbers before we meet."
          text="Three quick tools. Move the sliders and watch the answer change."
        />
        <Reveal className="calc-shell">
          <div className="calc-tabs" role="tablist" aria-label="Calculators">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={tab === t.id ? 'is-on' : ''}
                onClick={() => setTab(t.id)}
              >
                {tab === t.id && <motion.span layoutId="calc-tab" className="calc-tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28 }}
            >
              <Comp />
            </motion.div>
          </AnimatePresence>
          <div className="calc-foot">
            <Link to={`/contact?topic=${encodeURIComponent(current.label)}`} className="btn btn-lime">
              {current.cta} <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
