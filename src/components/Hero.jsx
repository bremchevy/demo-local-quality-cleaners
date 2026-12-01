import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Clock3, MapPin, Repeat, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ease } from './ui.jsx';

const CHECKLIST = [
  'Dust surfaces, sills & light fixtures',
  'Kitchen counters, sink & appliance fronts',
  'Bathrooms sanitized top to bottom',
  'Mirrors & glass streak-free',
  'Floors vacuumed & mopped, edge to edge',
  'Final walk-through against the checklist',
];

function ChecklistCard() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce ? CHECKLIST.length : 0);

  useEffect(() => {
    if (reduce) {
      setDone(CHECKLIST.length);
      return undefined;
    }
    const complete = done >= CHECKLIST.length;
    const t = setTimeout(() => setDone(complete ? 0 : done + 1), complete ? 2600 : done === 0 ? 900 : 780);
    return () => clearTimeout(t);
  }, [done, reduce]);

  const complete = done >= CHECKLIST.length;
  const pct = Math.round((done / CHECKLIST.length) * 100);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-leaf-300/30 via-sky-200/30 to-navy-300/30 blur-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.25 }}
        className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/90 p-6 shadow-lift backdrop-blur sm:p-7"
        role="img"
        aria-label="Animated visit checklist: each task gets ticked off in order, the same standard every visit."
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Visit checklist</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-navy-700">Standard home clean</p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={complete ? 'done' : 'progress'}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                complete ? 'bg-leaf-500 text-white' : 'bg-navy-50 text-navy-600'
              }`}
            >
              {complete ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-leaf-500" />}
              {complete ? 'Complete' : 'In progress'}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy-50">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-leaf-500 to-leaf-400"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
          <span className="tabular w-10 text-right text-xs font-semibold text-navy-600">{pct}%</span>
        </div>

        <ul className="mt-5 space-y-1.5">
          {CHECKLIST.map((item, i) => {
            const checked = i < done;
            const current = i === done && !complete;
            return (
              <li
                key={item}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 ${
                  current ? 'bg-ice' : 'bg-transparent'
                }`}
              >
                <span
                  className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    checked ? 'border-leaf-500 bg-leaf-500' : current ? 'border-leaf-400' : 'border-slate-200'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
                    <motion.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="white"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                      transition={{ duration: 0.35, ease }}
                    />
                  </svg>
                  {checked && i === done - 1 && !reduce && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-leaf-400"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </span>
                <span
                  className={`text-sm transition-colors duration-300 ${checked ? 'text-slate-400' : current ? 'font-medium text-navy-700' : 'text-slate-600'}`}
                >
                  {item}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Repeat className="h-3.5 w-3.5 text-leaf-600" /> Same standard, every visit
          </span>
          <span className="tabular font-semibold text-navy-600">
            {Math.min(done, CHECKLIST.length)}/{CHECKLIST.length} tasks
          </span>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.7 }}
        className="absolute -left-4 -top-6 hidden items-center gap-2.5 rounded-2xl border border-white bg-white/95 px-3.5 py-2.5 shadow-card sm:-left-12 sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-leaf-50 text-leaf-600">
          <Clock3 className="h-4 w-4" />
        </span>
        <span className="text-xs leading-tight">
          <span className="block font-semibold text-navy-700">Online estimate</span>
          <span className="text-slate-500">in under a minute</span>
        </span>
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.9 }}
        className="absolute -bottom-6 -right-3 hidden items-center gap-2.5 rounded-2xl bg-navy-700 px-3.5 py-2.5 text-white shadow-lift sm:-right-8 sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-leaf-300">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="text-xs leading-tight">
          <span className="block font-semibold">Hartford County</span>
          <span className="text-navy-100/70">Based in Middletown</span>
        </span>
      </motion.div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.08 * i } }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ice">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0" />
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-leaf-200/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-40 top-1/2 h-[420px] w-[420px] rounded-full bg-sky-200/50 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-32 lg:pt-24">
        <div>
          <motion.span variants={fadeUp} initial="hidden" animate="show" custom={0} className="eyebrow">
            <Sparkles className="h-3.5 w-3.5 text-leaf-500" /> Middletown · Hartford County, CT
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.25rem]"
          >
            Cleaning Done Properly.{' '}
            <span className="relative whitespace-nowrap text-leaf-500">
              Every Room,
              <svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-3 w-full">
                <motion.path
                  d="M3 11 C 80 3, 200 3, 297 9"
                  fill="none"
                  stroke="#35b558"
                  strokeOpacity=".35"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, ease, delay: 0.7 }}
                />
              </svg>
            </span>{' '}
            Every Time.
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Professional cleaning for homes and offices across Middletown and Hartford County, quoted online in under a minute.
            No phone tag, no guesswork, just a clear checklist and a clear price.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#build" className="btn-navy !px-6 !py-3.5 text-[15px]">
              <SlidersHorizontal className="h-4 w-4" /> Build Your Clean
            </a>
            <a href="#quote" className="btn-green group !px-6 !py-3.5 text-[15px]">
              Get a Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
          <motion.ul
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm text-slate-600 sm:grid-cols-3"
          >
            {['Homes & offices', 'Instant online estimate', 'Up to 15% off recurring'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-leaf-500/15 text-leaf-600">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
        <ChecklistCard />
      </div>
    </section>
  );
}
