import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../data.js';
import { SectionHeading, ease } from './ui.jsx';

function PanelArt({ type }) {
  const common = { fill: 'none', stroke: 'white', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]" aria-hidden="true">
      <defs>
        <pattern id={`dots-${type}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="white" fillOpacity=".18" />
        </pattern>
        <radialGradient id={`shine-${type}`} cx="80%" cy="0%" r="90%">
          <stop offset="0" stopColor="white" stopOpacity=".35" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#dots-${type})`} />
      <rect width="320" height="180" fill={`url(#shine-${type})`} />
      <g opacity=".5" {...common}>
        {type === 'house' && (
          <>
            <path d="M190 130V82l45-34 45 34v48" />
            <path d="M178 90l57-44 57 44" strokeOpacity=".6" />
            <rect x="222" y="98" width="26" height="32" rx="3" />
            <path d="M200 96h12v12h-12zM258 96h12v12h-12z" />
            <path d="M160 130h150" strokeOpacity=".5" />
          </>
        )}
        {type === 'office' && (
          <>
            <rect x="196" y="40" width="70" height="100" rx="4" />
            <rect x="266" y="72" width="36" height="68" rx="4" />
            {[0, 1, 2, 3, 4].map((r) =>
              [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={206 + c * 20} y={52 + r * 16} width="10" height="8" rx="1.5" strokeOpacity={0.5 + ((r + c) % 3) * 0.2} />),
            )}
            <path d="M170 140h150" strokeOpacity=".5" />
          </>
        )}
        {type === 'deep' && (
          <>
            <path d="M246 36l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" />
            <path d="M288 92l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" strokeOpacity=".8" />
            <path d="M210 104l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" strokeOpacity=".7" />
            <circle cx="262" cy="134" r="10" strokeOpacity=".6" />
            <circle cx="186" cy="58" r="6" strokeOpacity=".5" />
          </>
        )}
        {type === 'move' && (
          <>
            <path d="M196 92h44v44h-44z" />
            <path d="M196 92l22-14 22 14M218 78v14" strokeOpacity=".7" />
            <path d="M250 104h40v32h-40z" />
            <path d="M262 104v10h16v-10" strokeOpacity=".7" />
            <path d="M226 50h40v28h-40z" strokeOpacity=".7" />
            <path d="M170 136h150" strokeOpacity=".5" />
          </>
        )}
      </g>
    </svg>
  );
}

export default function Services({ onPick }) {
  return (
    <section id="services" className="relative bg-white py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Four ways to a properly clean space."
            sub="Pick the visit that fits. Every option follows a written checklist, so what you book is exactly what gets done."
          />
          <a href="#build" className="btn-ghost self-start lg:self-auto">
            Compare prices in Build Your Clean <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, ease, delay: (i % 2) * 0.12 + Math.floor(i / 2) * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-navy-200 hover:shadow-lift"
              >
                <div className={`relative h-48 overflow-hidden bg-gradient-to-br sm:h-56 ${s.panel}`}>
                  <PanelArt type={s.art} />
                  <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <span className="absolute bottom-5 left-6 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-700 shadow">
                    From <span className="tabular">${s.base}</span>
                  </span>
                  <span className="absolute right-5 top-5 font-display text-sm font-semibold text-white/60">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-2xl font-bold">{s.name}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{s.blurb}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Check className="h-4 w-4 shrink-0 text-leaf-500" strokeWidth={2.75} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onPick(s.id)}
                    className="mt-7 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy-700 transition-colors hover:text-leaf-600"
                  >
                    Build this clean
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
