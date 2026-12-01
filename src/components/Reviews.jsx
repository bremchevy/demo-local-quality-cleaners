import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data.js';
import { SectionHeading, ease } from './ui.jsx';

const DELAY = 6000;

export default function Reviews() {
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback((d) => setState(([i]) => [(i + d + REVIEWS.length) % REVIEWS.length, d]), []);

  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = setTimeout(() => go(1), DELAY);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const r = REVIEWS[index];

  return (
    <section id="reviews" className="relative overflow-hidden bg-navy-800 py-24 text-white lg:py-32">
      <div aria-hidden="true" className="bg-grid-dark mask-fade absolute inset-0" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-leaf-500/10 blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading dark eyebrow="Client words (sample quotes)" title="What a properly done clean feels like." />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous quote"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition hover:-translate-x-0.5 hover:border-white/40 hover:bg-white/5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next quote"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-500 text-white transition hover:translate-x-0.5 hover:bg-leaf-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:p-12 lg:p-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Sample client quotes"
        >
          <Quote aria-hidden="true" className="absolute right-8 top-8 h-24 w-24 text-white/[0.05] sm:h-32 sm:w-32" />
          <div className="relative min-h-[260px] sm:min-h-[220px]">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={index}
                custom={dir}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 40 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -40 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease }}
                aria-live={paused ? 'polite' : 'off'}
              >
                <blockquote className="max-w-4xl text-balance font-display text-2xl font-medium leading-snug text-white sm:text-3xl lg:text-[2.1rem]">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 font-display text-lg font-bold text-white">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">
                      {r.name} — {r.town}
                    </span>
                    <span className="text-sm text-navy-100/60">{r.service}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="relative mt-10 flex items-center gap-3">
            {REVIEWS.map((rv, i) => (
              <button
                key={rv.name}
                type="button"
                aria-label={`Show quote ${i + 1}`}
                aria-current={i === index}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10 sm:max-w-[120px]"
              >
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-leaf-400"
                    initial={{ width: paused || reduce ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: paused || reduce ? 0 : DELAY / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
            <span className="ml-auto text-xs text-navy-100/50">{paused ? 'Paused' : 'Auto-advancing'} · sample quotes for this concept</span>
          </div>
        </div>
      </div>
    </section>
  );
}
