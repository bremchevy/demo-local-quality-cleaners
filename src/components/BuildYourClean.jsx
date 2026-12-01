import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowRight, Info, Minus, Plus, RotateCcw, Send, ClipboardList } from 'lucide-react';
import { ADDONS, FREQUENCIES, SERVICES } from '../data.js';
import { AnimatedNumber, SectionHeading, ease } from './ui.jsx';

const usd = (n) => `$${n.toLocaleString('en-US')}`;

function Switch({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300 ${
        on ? 'bg-leaf-500' : 'bg-white/15'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 600, damping: 34 }}
        className={`h-6 w-6 rounded-full bg-white shadow ${on ? 'ml-auto' : ''}`}
      />
    </button>
  );
}

export default function BuildYourClean({ service, setService, onSend }) {
  const [baseOn, setBaseOn] = useState(true);
  const [addons, setAddons] = useState({ kitchen: false, oven: false, windows: false, laundry: false, pet: false });
  const [baths, setBaths] = useState(0);
  const [freq, setFreq] = useState('once');

  const svc = SERVICES.find((s) => s.id === service) ?? SERVICES[0];
  const f = FREQUENCIES.find((x) => x.id === freq);

  const lines = useMemo(() => {
    const out = [];
    if (baseOn) out.push({ id: 'base', label: `${svc.name} base clean`, amount: svc.base });
    ADDONS.forEach((a) => {
      if (a.perRoom) {
        if (baths > 0) out.push({ id: a.id, label: `${a.name} × ${baths} room${baths > 1 ? 's' : ''}`, amount: a.price * baths });
      } else if (addons[a.id]) {
        out.push({ id: a.id, label: a.name, amount: a.price });
      }
    });
    return out;
  }, [baseOn, svc, addons, baths]);

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const discount = Math.round(subtotal * f.discount);
  const total = subtotal - discount;
  const empty = lines.length === 0;

  const reset = () => {
    setBaseOn(true);
    setAddons({ kitchen: false, oven: false, windows: false, laundry: false, pet: false });
    setBaths(0);
    setFreq('once');
  };

  const send = () => {
    const msg = [
      'Hi! Here is the clean I built on your site:',
      '',
      ...lines.map((l) => `• ${l.label}: ${usd(l.amount)}`),
      '',
      `Frequency: ${f.label}${f.discount ? ` (−${Math.round(f.discount * 100)}%, saves ${usd(discount)})` : ''}`,
      `Estimated total: ${usd(total)}${freq === 'once' ? '' : ' per visit'}`,
      '',
      'I understand this is an estimate, to be confirmed after you see the details.',
    ].join('\n');
    onSend({ service: svc.id, message: msg });
  };

  return (
    <section id="build" className="relative overflow-hidden bg-navy-700 py-24 text-white lg:py-32">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
      <div aria-hidden="true" className="absolute -left-32 top-10 h-[480px] w-[480px] rounded-full bg-leaf-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-full bg-sky-400/10 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="Build Your Clean"
          title="Design your visit. Watch the price as you go."
          sub="Choose a service, switch tasks on and off and pick how often. Your estimate updates instantly, then drops straight into the quote form."
        />

        <div className="mt-12" role="radiogroup" aria-label="Service type">
          <LayoutGroup id="svc">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                const on = s.id === service;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setService(s.id)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-300 sm:p-5 ${
                      on ? 'border-white text-navy-700' : 'border-white/10 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.07]'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="svc-bg"
                        className="absolute inset-0 bg-white"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative flex items-start justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                          on ? 'bg-leaf-500 text-white' : 'bg-white/10 text-leaf-300'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? 'border-leaf-500' : 'border-white/25'}`}
                      >
                        {on && <motion.span layoutId="svc-dot" className="h-2.5 w-2.5 rounded-full bg-leaf-500" />}
                      </span>
                    </span>
                    <span className="relative mt-4 block font-display text-[15px] font-semibold leading-tight sm:text-base">{s.name}</span>
                    <span className={`relative mt-1 block text-sm ${on ? 'text-slate-500' : 'text-navy-100/60'}`}>
                      <span className="tabular">${s.base}</span> base
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-semibold">Base clean</p>
                  <p className="mt-1 text-sm text-navy-100/65">
                    The full {svc.name.toLowerCase()} checklist, room by room.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="tabular hidden font-display font-semibold text-leaf-300 sm:block">{usd(svc.base)}</span>
                  <Switch on={baseOn} onChange={() => setBaseOn((b) => !b)} label="Include base clean" />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-lg font-semibold">Add-ons</p>
                <p className="text-xs text-navy-100/55">Toggle as many as you like</p>
              </div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ADDONS.map((a) => {
                  const Icon = a.icon;
                  const on = a.perRoom ? baths > 0 : addons[a.id];
                  return (
                    <li
                      key={a.id}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-all duration-300 ${
                        on ? 'border-leaf-400/60 bg-leaf-500/10' : 'border-white/10 bg-navy-800/40 hover:border-white/20'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          on ? 'bg-leaf-500 text-white' : 'bg-white/10 text-navy-100'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight">{a.name}</span>
                        <span className="mt-0.5 block text-xs text-navy-100/55">
                          +${a.price}
                          {a.perRoom ? ' / room' : ''} · {a.note}
                        </span>
                      </span>
                      {a.perRoom ? (
                        <span className="flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-navy-900/40 p-1">
                          <button
                            type="button"
                            aria-label="Remove a bathroom"
                            disabled={baths === 0}
                            onClick={() => setBaths((n) => Math.max(0, n - 1))}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-white transition hover:bg-white/10 disabled:opacity-30"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular w-5 text-center text-sm font-semibold" aria-live="polite" aria-label={`${baths} bathrooms`}>
                            {baths}
                          </span>
                          <button
                            type="button"
                            aria-label="Add a bathroom"
                            disabled={baths === 6}
                            onClick={() => setBaths((n) => Math.min(6, n + 1))}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-leaf-500 text-white transition hover:bg-leaf-400 disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ) : (
                        <Switch on={on} onChange={() => setAddons((s) => ({ ...s, [a.id]: !s[a.id] }))} label={`${a.name}, plus $${a.price}`} />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-lg font-semibold">How often?</p>
                <p className="text-xs text-navy-100/55">Recurring visits cost less</p>
              </div>
              <div role="radiogroup" aria-label="Frequency" className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-navy-900/50 p-1.5 sm:grid-cols-4">
                {FREQUENCIES.map((x) => {
                  const on = x.id === freq;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setFreq(x.id)}
                      className={`relative rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-navy-700' : 'text-navy-100/75 hover:text-white'}`}
                    >
                      {on && (
                        <motion.span layoutId="freq-pill" className="absolute inset-0 rounded-xl bg-white shadow" transition={{ type: 'spring', stiffness: 450, damping: 36 }} />
                      )}
                      <span className="relative">{x.label}</span>
                      {x.discount > 0 && (
                        <span className={`relative ml-1.5 text-xs font-bold ${on ? 'text-leaf-600' : 'text-leaf-300'}`}>−{Math.round(x.discount * 100)}%</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Your Clean summary">
            <div className="relative overflow-hidden rounded-3xl bg-white p-6 text-slate-600 shadow-[0_40px_80px_-30px_rgba(0,0,0,.55)] sm:p-7">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-leaf-100 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white">
                    <ClipboardList className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-navy-700">Your Clean</p>
                    <p className="text-xs text-slate-500">
                      {svc.name} · {f.label}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-slate-100 hover:text-navy-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              </div>

              <ul className="relative mt-6 min-h-[120px] space-y-1" aria-live="polite">
                <AnimatePresence initial={false} mode="popLayout">
                  {lines.map((l) => (
                    <motion.li
                      key={l.id}
                      layout
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3, ease }}
                      className="flex items-center justify-between gap-3 rounded-lg py-2 text-sm"
                    >
                      <span className="flex items-center gap-2.5 text-slate-700">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" />
                        {l.label}
                      </span>
                      <span className="tabular font-semibold text-navy-700">{usd(l.amount)}</span>
                    </motion.li>
                  ))}
                  {empty && (
                    <motion.li
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-sm text-slate-400"
                    >
                      Switch on the base clean or choose an add-on to start building.
                    </motion.li>
                  )}
                </AnimatePresence>
              </ul>

              <div className="relative mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <AnimatedNumber value={subtotal} className="font-semibold text-navy-700" />
                </div>
                <AnimatePresence initial={false}>
                  {discount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex justify-between overflow-hidden text-leaf-600"
                    >
                      <span>
                        {f.label} discount (−{Math.round(f.discount * 100)}%)
                      </span>
                      <span className="tabular font-semibold">
                        −<AnimatedNumber value={discount} />
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative mt-5 flex items-end justify-between rounded-2xl bg-ice p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Estimated total</p>
                  <p className="mt-0.5 text-xs text-slate-400">{freq === 'once' ? 'One-time visit' : 'Per visit'}</p>
                </div>
                <motion.p key={total} initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={{ duration: 0.3 }} className="font-display text-4xl font-bold text-navy-700">
                  <AnimatedNumber value={total} />
                </motion.p>
              </div>

              <p className="relative mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-400" />
                Estimate only — confirmed after we see the details.
              </p>

              <button type="button" onClick={send} disabled={empty} className="btn-green group relative mt-5 w-full !py-3.5 text-[15px]">
                <Send className="h-4 w-4" /> Send this to my quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
