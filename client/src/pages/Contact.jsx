import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiMessageCircle, FiPhone } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/ui';
import { site } from '../data/site';

const topics = ['Mutual funds & SIP', 'LIC & life cover', 'Health insurance', 'Motor, home or business', 'Full financial review'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const weekdaySlots = ['10:00 am', '11:30 am', '2:00 pm', '4:00 pm', '5:00 pm'];
const saturdaySlots = ['10:30 am', '12:00 noon', '2:30 pm'];

/** The next six days the office is open. */
function nextOpenDays() {
  const days = [];
  const d = new Date();
  while (days.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d));
  }
  return days;
}

export default function Contact() {
  const [params] = useSearchParams();
  const preset = params.get('topic');
  const days = useMemo(nextOpenDays, []);

  const [topic, setTopic] = useState(topics[0]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('');
  const [mode, setMode] = useState('At our office');
  const [form, setForm] = useState({ name: '', phone: '', email: '', note: preset ? `I would like to know more about: ${preset}` : '' });
  const [status, setStatus] = useState('idle'); // idle | sending | done | failed
  const [error, setError] = useState('');

  const selected = days[day];
  const slots = selected.getDay() === 6 ? saturdaySlots : weekdaySlots;
  const when = `${DOW[selected.getDay()]} ${selected.getDate()} ${MON[selected.getMonth()]}${slot ? `, ${slot}` : ''}`;
  const summary = `${topic} · ${when} · ${mode}`;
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
        eyebrow="Free consultation"
        title="Pick a time. We will call to confirm."
        text="Thirty minutes with an advisor, at our office or on the phone. No charge and nothing to sign."
      />

      <section className="contact">
        <div className="container contact-layout">
          <Reveal className="booking">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="done" className="booking-done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <FiCheckCircle className="booking-done-icon" aria-hidden="true" />
                  <h2>Thank you, {form.name.split(' ')[0]}. Your request is in.</h2>
                  <p>We will call {form.phone} during office hours to confirm. If that slot is taken we will offer the nearest one.</p>
                  <dl>
                    <div><dt>Topic</dt><dd>{topic}</dd></div>
                    <div><dt>When</dt><dd>{when}</dd></div>
                    <div><dt>How</dt><dd>{mode}</dd></div>
                  </dl>
                  <button type="button" className="btn btn-outline-dark" onClick={() => setStatus('idle')}>Change this request</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
                  <fieldset>
                    <legend><span>1</span> What would you like to talk about?</legend>
                    <div className="chips">
                      {topics.map((t) => (
                        <button key={t} type="button" className={`chip chip-light${topic === t ? ' is-on' : ''}`} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend><span>2</span> Choose a day and time</legend>
                    <div className="day-grid">
                      {days.map((d, i) => (
                        <button key={d.toISOString()} type="button" className={`day${day === i ? ' is-on' : ''}`} aria-pressed={day === i} onClick={() => { setDay(i); setSlot(''); }}>
                          <small>{DOW[d.getDay()]}</small>
                          <strong className="tabular">{d.getDate()}</strong>
                          <small>{MON[d.getMonth()]}</small>
                        </button>
                      ))}
                    </div>
                    <div className="chips">
                      {slots.map((s) => (
                        <button key={s} type="button" className={`chip chip-light${slot === s ? ' is-on' : ''}`} aria-pressed={slot === s} onClick={() => setSlot(s)}>{s}</button>
                      ))}
                    </div>
                    <div className="chips">
                      {['At our office', 'Phone call'].map((m) => (
                        <button key={m} type="button" className={`chip chip-light${mode === m ? ' is-on' : ''}`} aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend><span>3</span> Your details</legend>
                    <div className="form-row">
                      <div className="field"><label htmlFor="b-name">Full name</label><input id="b-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} /></div>
                      <div className="field"><label htmlFor="b-phone">Mobile number</label><input id="b-phone" type="tel" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={set('phone')} /></div>
                    </div>
                    <div className="field"><label htmlFor="b-email">Email</label><input id="b-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} /></div>
                    <div className="field"><label htmlFor="b-note">Anything we should know first? <em>(optional)</em></label><textarea id="b-note" rows="3" value={form.note} onChange={set('note')} /></div>
                  </fieldset>

                  <div className="booking-foot">
                    <p aria-live="polite">{slot ? summary : 'Choose a time above to finish your request.'}</p>
                    <button type="submit" className="btn btn-dark" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending…' : 'Request this appointment'}
                    </button>
                    {error && <p role="alert" className="form-error">{error}</p>}
                    {status === 'failed' && (
                      <p role="alert" className="form-error">
                        We could not send that just now. <a href={`${site.whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer">Send it on WhatsApp instead</a> or call {site.phone}.
                      </p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <aside className="contact-aside">
            <Reveal className="contact-card contact-card-dark" delay={0.1}>
              <h2>Or reach us directly</h2>
              <a href={site.phoneHref} className="contact-line"><FiPhone aria-hidden="true" /><span><small>Phone</small>{site.phone}</span></a>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="contact-line"><FiMessageCircle aria-hidden="true" /><span><small>WhatsApp</small>Message us</span></a>
              <a href={`mailto:${site.email}`} className="contact-line"><FiMail aria-hidden="true" /><span><small>Email</small>{site.email}</span></a>
              <div className="contact-line"><FiMapPin aria-hidden="true" /><span><small>Office</small>{site.addressLines.join(', ')}</span></div>
            </Reveal>
            <Reveal className="contact-card" delay={0.16}>
              <h2><FiClock aria-hidden="true" /> Office hours</h2>
              <ul className="hours">
                {site.hours.map(([d, h]) => <li key={d}><span>{d}</span><span>{h}</span></li>)}
              </ul>
            </Reveal>
            <Reveal className="contact-card" delay={0.22}>
              <h2>What to bring</h2>
              <p>Your existing policies, your latest mutual fund statement if you have one, and a rough idea of your monthly income and expenses.</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </main>
  );
}
