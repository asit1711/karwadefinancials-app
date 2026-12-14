import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHead } from './ui';
import { formatINR } from '../data/site';

function Slider({ id, label, value, display, min, max, step, onChange }) {
  return (
    <div className="field-range">
      <div className="field-range-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="num">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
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
        <p className="calc-key"><span>Value at the end</span><strong className="num">{formatINR(total)}</strong></p>
        <dl className="ruled calc-rows">
          <div><dt>You invest</dt><dd className="num">{formatINR(invested)}</dd></div>
          <div><dt>Estimated growth</dt><dd className="num">{formatINR(total - invested)}</dd></div>
        </dl>
        <figure className="calc-figure">
          <svg viewBox="0 0 600 236" className="calc-chart" role="img" aria-label="Chart of amount invested against estimated value over time">
            <path className="chart-grid" d="M8 18H592M8 88H592M8 158H592M8 228H592" />
            <path className="chart-area" d={areaPath} />
            <path className="chart-invest" d={investPath} />
            <path className="chart-value" d={valuePath} />
          </svg>
          <figcaption>
            <span>Today to year {yrs}</span>
            <span className="legend legend--value">Estimated value</span>
            <span className="legend legend--invest">Amount invested</span>
          </figcaption>
        </figure>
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
    ['Cost today', formatINR(cost), (cost / future) * 100, ''],
    ['What you put in', formatINR(paid), Math.min(100, (paid / future) * 100), ''],
    ['Cost when you need it', formatINR(future), 100, ' is-key'],
  ];

  return (
    <div className="calc-grid">
      <div className="calc-controls">
        <div className="chips" role="group" aria-label="Goal">
          {goalPresets.map(([label, c, y], idx) => (
            <button
              key={label}
              type="button"
              className="chip"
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
        <p className="calc-key"><span>Invest every month</span><strong className="num">₹{(Math.round(sip / 100) * 100).toLocaleString('en-IN')}</strong></p>
        <dl className="ruled calc-rows calc-rows--bars">
          {rows.map(([label, val, pct, cls]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="num">{val}</dd>
              <span className={`bar${cls}`} style={{ transform: `scaleX(${pct / 100})` }} aria-hidden="true" />
            </div>
          ))}
        </dl>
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
  return (
    <div className="calc-grid">
      <div className="calc-controls">
        <Slider id="cov-age" label="Your age" value={age} display={`${age}`} min={21} max={60} step={1} onChange={setAge} />
        <Slider id="cov-inc" label="Yearly income" value={income} display={formatINR(income)} min={200000} max={5000000} step={50000} onChange={setIncome} />
        <Slider id="cov-loan" label="Loans still to repay" value={loans} display={formatINR(loans)} min={0} max={10000000} step={100000} onChange={setLoans} />
        <Slider id="cov-have" label="Life cover you already have" value={have} display={formatINR(have)} min={0} max={30000000} step={500000} onChange={setHave} />
        <p className="calc-note">A rule of thumb: {mult} times yearly income at your age, plus loans. Your real need depends on your family and savings.</p>
      </div>
      <div className="calc-result">
        <p className="calc-key"><span>Suggested life cover</span><strong className="num">{formatINR(need)}</strong></p>
        <dl className="ruled calc-rows calc-rows--bars">
          <div>
            <dt>You have</dt>
            <dd className="num">{formatINR(have)}, {pct}% covered</dd>
            <span className="bar is-key" style={{ transform: `scaleX(${pct / 100})` }} aria-hidden="true" />
          </div>
          <div><dt>Gap</dt><dd className="num">{formatINR(gap)}</dd></div>
        </dl>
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
    <section className="band calcs" id="calculators">
      <div className="container">
        <SectionHead
          split
          title="Run the numbers before we meet."
          text="Three quick tools. Move the sliders and watch the answer change."
        />
        <div className="seg" role="tablist" aria-label="Calculators">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`calc-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="calc-panel"
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="calc-panel" aria-labelledby={`calc-tab-${tab}`}>
          <Comp />
        </div>
        <div className="calc-foot">
          <Link to={`/contact?topic=${encodeURIComponent(current.label)}`} className="link">{current.cta}</Link>
        </div>
      </div>
    </section>
  );
}
