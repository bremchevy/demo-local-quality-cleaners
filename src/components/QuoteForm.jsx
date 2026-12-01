import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Loader2, MessageSquareText, ShieldCheck, Sparkles, Timer } from 'lucide-react';
import { SERVICES } from '../data.js';
import { SectionHeading, ease } from './ui.jsx';

const EMPTY = { name: '', contact: '', service: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  const c = v.contact.trim();
  const digits = c.replace(/\D/g, '');
  if (!c) e.contact = 'Add a phone number or email so we can reply.';
  else if (c.includes('@') ? !EMAIL.test(c) : digits.length < 10 || /[a-z]/i.test(c))
    e.contact = 'That does not look like a valid phone number or email.';
  if (!v.service) e.service = 'Choose the service you need.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little about the space (10+ characters).';
  return e;
}

function Field({ id, label, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-700">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {error}
          </motion.p>
        ) : (
          hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function QuoteForm({ prefill }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [flash, setFlash] = useState(false);
  const firstName = useRef('');

  useEffect(() => {
    if (!prefill) return undefined;
    setValues((v) => ({ ...v, service: prefill.service, message: prefill.message }));
    setStatus('idle');
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 2400);
    return () => clearTimeout(t);
  }, [prefill]);

  const errors = validate(values);
  const show = (k) => (touched[k] || status === 'tried') && errors[k];

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length) {
      setStatus('tried');
      const first = ['name', 'contact', 'service', 'message'].find((k) => errors[k]);
      document.getElementById(`q-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    firstName.current = values.name.trim().split(/\s+/)[0];
    setTimeout(() => setStatus('sent'), 1100);
  };

  const again = () => {
    setValues(EMPTY);
    setTouched({});
    setStatus('idle');
  };

  const aria = (k) => ({ 'aria-invalid': !!show(k), 'aria-describedby': show(k) ? `q-${k}-error` : undefined });

  return (
    <section id="quote" className="relative overflow-hidden bg-ice py-24 lg:py-32">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0 opacity-80" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Get a Quote"
            title="Tell us about the space. We will confirm your price."
            sub="Send the details once and get a clear answer back, by the method you prefer."
          />
          <ul className="mt-10 space-y-5">
            {[
              { icon: Timer, t: 'Under a minute', d: 'Four fields. Or build your clean first and we will fill the message in for you.' },
              { icon: MessageSquareText, t: 'Reply your way', d: 'Leave a phone number or an email address, whichever you actually check.' },
              { icon: ShieldCheck, t: 'No obligation', d: 'Your estimate is confirmed after we see the details. Nothing is booked until you say so.' },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-leaf-600 shadow-card">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display font-semibold text-navy-700">{t}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-lift sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              {status !== 'sent' ? (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={submit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.4, ease }}
                  className="space-y-5"
                  aria-label="Quote request form"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="q-name" label="Name" error={show('name')}>
                      <input id="q-name" className={`field ${show('name') ? 'field-error' : ''}`} autoComplete="name" placeholder="Your full name" value={values.name} onChange={set('name')} onBlur={blur('name')} {...aria('name')} />
                    </Field>
                    <Field id="q-contact" label="Phone or email" error={show('contact')}>
                      <input id="q-contact" className={`field ${show('contact') ? 'field-error' : ''}`} autoComplete="email" inputMode="email" placeholder="you@email.com or phone" value={values.contact} onChange={set('contact')} onBlur={blur('contact')} {...aria('contact')} />
                    </Field>
                  </div>
                  <Field id="q-service" label="Service" error={show('service')}>
                    <select id="q-service" className={`field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 ${show('service') ? 'field-error' : ''} ${values.service ? '' : 'text-slate-400'}`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23103a5c' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} value={values.service} onChange={set('service')} onBlur={blur('service')} {...aria('service')}>
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                      <option value="unsure">Not sure yet</option>
                    </select>
                  </Field>
                  <Field id="q-message" label="Message" error={show('message')} hint="Tip: use Build Your Clean above and your selections land here automatically.">
                    <div className="relative">
                      <textarea
                        id="q-message"
                        rows={7}
                        className={`field resize-y leading-relaxed transition-shadow duration-500 ${show('message') ? 'field-error' : ''} ${flash ? '!border-leaf-500 ring-4 ring-leaf-500/20' : ''}`}
                        placeholder="Rooms, square footage, pets, preferred days, anything we should know."
                        value={values.message}
                        onChange={set('message')}
                        onBlur={blur('message')}
                        {...aria('message')}
                      />
                      <AnimatePresence>
                        {flash && (
                          <motion.span
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="pointer-events-none absolute -top-3 right-3 inline-flex items-center gap-1 rounded-full bg-leaf-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow"
                            role="status"
                          >
                            <Sparkles className="h-3 w-3" /> Filled from Build Your Clean
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </Field>
                  <button type="submit" disabled={status === 'sending'} className="btn-green group w-full !py-4 text-[15px]">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Preparing your request
                      </>
                    ) : (
                      <>
                        Request my quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400">Concept demo: this form validates but does not send anything.</p>
                </motion.form>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="relative">
                    <motion.span
                      className="absolute inset-0 rounded-full bg-leaf-400/30"
                      initial={{ scale: 0.6, opacity: 1 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                    />
                    <svg viewBox="0 0 96 96" className="relative h-24 w-24">
                      <motion.circle cx="48" cy="48" r="44" fill="#35b558" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} style={{ transformOrigin: '48px 48px' }} />
                      <motion.path d="M30 49.5 42.5 62 66 36" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.35, ease }} />
                    </svg>
                  </div>
                  <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ease }} className="mt-8 text-3xl font-bold">
                    Thanks, {firstName.current}. Request ready.
                  </motion.h3>
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ease }} className="mt-3 max-w-sm leading-relaxed text-slate-600">
                    On the live site, your details would go straight to the Local Quality Cleaners team for a confirmed price. This concept preview does not send or store anything.
                  </motion.p>
                  <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} type="button" onClick={again} className="btn-ghost mt-8">
                    Start another request
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
