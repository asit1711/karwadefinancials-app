import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PageHero from '../components/PageHero';
import { DOW, MON, nextOpenDays, site } from '../data/site';

const topics = ['Mutual funds & SIP', 'LIC & life cover', 'Health insurance', 'Motor, home or business', 'Full financial review'];
const weekdaySlots = ['10:00 am', '11:30 am', '2:00 pm', '4:00 pm', '5:00 pm'];
const saturdaySlots = ['10:30 am', '12:00 noon', '2:30 pm'];

export default function Contact() {
  const [params] = useSearchParams();
  const preset = params.get('topic');
  const days = useMemo(nextOpenDays, []);

  const [topic, setTopic] = useState(topics[0]);
  const [day, setDay] = useState(() => {
    const asked = Number(params.get('day'));
    return Number.isInteger(asked) && asked >= 0 && asked < 6 ? asked : 0;
  });
  const [slot, setSlot] = useState('');
  const [mode, setMode] = useState('At our office');
  const [form, setForm] = useState({ name: '', phone: '', email: '', note: preset ? `I would like to know more about: ${preset}` : '' });
  const [status, setStatus] = useState('idle'); // idle | sending | done | failed
  const [error, setError] = useState('');

  const selected = days[day];
  const slots = selected.getDay() === 6 ? saturdaySlots : weekdaySlots;
  const when = `${DOW[selected.getDay()]} ${selected.getDate()} ${MON[selected.getMonth()]}${slot ? `, ${slot}` : ''}`;
  const summary = `${topic}, ${when}, ${mode.toLowerCase()}`;
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const whatsappText = encodeURIComponent(
    `Hello, I would like to book a free consultation.\nName: ${form.name}\nTopic: ${topic}\nPreferred time: ${when} (${mode})`
  );

  const submit = async (e) => {
    e.preventDefault();
    if (!slot) return setError('Please choose a time slot.');
    if (!form.name.trim()) return setError('Please enter your name.');
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Please enter a 10-digit mobile number.');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.');
    setError('');
    setStatus('sending');
    try {
      await axios.post('/api/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: `Consultation request: ${topic}`,
        message: `Preferred time: ${when}\nMeeting: ${mode}\nTopic: ${topic}\n\n${form.note || 'No extra notes.'}`,
      });
      setStatus('done');
    } catch {
      setStatus('failed');
    }
    return undefined;
  };

  return (
    <main>
      <PageHero
        title="Pick a time. We will call to confirm."
        text="Thirty minutes with an advisor, at our office or on the phone. No charge and nothing to sign."
      />

      <section className="section section--s">
        <div className="container contact-grid">
          <div className="booking">
            <h2>Request an appointment</h2>
            {status === 'done' ? (
              <div className="booking-done" role="status">
                <h3>Thank you, {form.name.split(' ')[0]}. Your request is in.</h3>
                <p>We will call {form.phone} during office hours to confirm. If that slot is taken we will offer the nearest one.</p>
                <dl className="ruled">
                  <div><dt>Topic</dt><dd>{topic}</dd></div>
                  <div><dt>When</dt><dd>{when}</dd></div>
                  <div><dt>How</dt><dd>{mode}</dd></div>
                </dl>
                <button type="button" className="btn btn--quiet" onClick={() => setStatus('idle')}>Change this request</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <fieldset>
                  <legend>What would you like to talk about?</legend>
                  <div className="chips">
                    {topics.map((t) => (
                      <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Choose a day and time</legend>
                  <div className="day-grid">
                    {days.map((d, i) => (
                      <button key={d.toISOString()} type="button" className="day" aria-pressed={day === i} onClick={() => { setDay(i); setSlot(''); }}>
                        <span>{DOW[d.getDay()]}</span>
                        <strong className="num">{d.getDate()}</strong>
                        <span>{MON[d.getMonth()]}</span>
                      </button>
                    ))}
                  </div>
                  <div className="chips">
                    {slots.map((s) => (
                      <button key={s} type="button" className="chip" aria-pressed={slot === s} onClick={() => setSlot(s)}>{s}</button>
                    ))}
                  </div>
                  <div className="chips">
                    {['At our office', 'Phone call'].map((m) => (
                      <button key={m} type="button" className="chip" aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Your details</legend>
                  <div className="form-row">
                    <div className="field"><label htmlFor="b-name">Full name</label><input id="b-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} /></div>
                    <div className="field"><label htmlFor="b-phone">Mobile number</label><input id="b-phone" type="tel" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={set('phone')} /></div>
                  </div>
                  <div className="field"><label htmlFor="b-email">Email</label><input id="b-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} /></div>
                  <div className="field"><label htmlFor="b-note">Anything we should know first? (optional)</label><textarea id="b-note" rows="3" value={form.note} onChange={set('note')} /></div>
                </fieldset>

                <div className="booking-foot">
                  <p aria-live="polite">{slot ? summary : 'Choose a time above to finish your request.'}</p>
                  <button type="submit" className="btn" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Request this appointment'}
                  </button>
                  {error && <p role="alert" className="form-error">{error}</p>}
                  {status === 'failed' && (
                    <p role="alert" className="form-error">
                      We could not send that just now. <a href={`${site.whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer">Send it on WhatsApp instead</a> or call {site.phone}.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>

          <aside className="contact-aside">
            <section>
              <h3>Or reach us directly</h3>
              <dl className="ruled">
                <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noreferrer">Message us</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>Office</dt><dd>{site.addressLines.join(', ')}</dd></div>
              </dl>
            </section>
            <section>
              <h3>Office hours</h3>
              <dl className="ruled">
                {site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd className="num">{h}</dd></div>)}
              </dl>
            </section>
            <section>
              <h3>What to bring</h3>
              <p>Your existing policies, your latest mutual fund statement if you have one, and a rough idea of your monthly income and expenses.</p>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
