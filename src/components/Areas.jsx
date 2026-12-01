import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { TOWNS } from '../data.js';
import { SectionHeading, ease } from './ui.jsx';

const W = 400;
const H = 380;
const project = ({ x, y }) => ({ x, y });

const RIVER =
  'M246 0 C 240 30, 236 60, 248 92 S 270 150, 262 190 S 248 240, 262 270 S 300 330, 340 346 S 390 362, 400 366';

function AreaMap({ hovered, setHovered }) {
  const dots = [];
  for (let x = 14; x < W; x += 18) for (let y = 14; y < H; y += 18) dots.push([x, y]);
  const hq = project(TOWNS[0]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Stylized map of the Hartford County towns served, centered on Middletown">
      <defs>
        <radialGradient id="area-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#35b558" stopOpacity=".28" />
          <stop offset="1" stopColor="#35b558" stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill="#103a5c" fillOpacity=".12" />
      ))}
      <circle cx={hq.x} cy={hq.y} r="150" fill="url(#area-glow)" />
      {[60, 110, 160].map((r) => (
        <circle key={r} cx={hq.x} cy={hq.y} r={r} fill="none" stroke="#103a5c" strokeOpacity=".1" strokeDasharray="3 6" />
      ))}
      <path d={RIVER} fill="none" stroke="#7fb0d4" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d={RIVER} fill="none" stroke="#ffffff" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 8" />
      {TOWNS.map((t) => {
        const p = project(t);
        return (
          <line key={`l-${t.name}`} x1={hq.x} y1={hq.y} x2={p.x} y2={p.y} stroke="#35b558" strokeOpacity={hovered === t.name ? 0.7 : 0.14} strokeWidth="1.2" className="transition-all duration-300" />
        );
      })}
      {TOWNS.map((t, i) => {
        const p = project(t);
        const on = hovered === t.name;
        return (
          <g
            key={t.name}
            onMouseEnter={() => setHovered(t.name)}
            onMouseLeave={() => setHovered(null)}
            className="cursor-default"
          >
            {t.hq && <circle cx={p.x} cy={p.y} r="16" fill="#35b558" fillOpacity=".18" className="animate-ping" style={{ transformOrigin: `${p.x}px ${p.y}px`, animationDuration: '2.4s' }} />}
            <motion.circle
              cx={p.x}
              cy={p.y}
              initial={{ r: 0 }}
              whileInView={{ r: t.hq ? 8 : 5.5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.06, ease }}
              fill={t.hq ? '#35b558' : on ? '#35b558' : '#103a5c'}
              stroke="#fff"
              strokeWidth="2.5"
              className="transition-colors duration-200"
            />
            <text
              x={p.x + 12}
              y={p.y + 4}
              className={`font-sans text-[11px] transition-all duration-200 ${on || t.hq ? 'font-bold' : 'font-medium'}`}
              fill={on ? '#289546' : '#103a5c'}
              fillOpacity={on || t.hq ? 1 : 0.7}
            >
              {t.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Areas() {
  const [hovered, setHovered] = useState(null);
  return (
    <section id="areas" className="relative overflow-hidden bg-ice py-24 lg:py-32">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0 opacity-70" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Based in Middletown. Across Hartford County."
            sub="Close enough to be reliable, local enough to be accountable. If you are in or near one of these towns, you are on the route."
          />
          <motion.ul
            className="mt-10 flex flex-wrap gap-2.5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
          >
            {TOWNS.map((t) => (
              <motion.li key={t.name} variants={{ hidden: { opacity: 0, y: 12, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } } }}>
                <button
                  type="button"
                  onMouseEnter={() => setHovered(t.name)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(t.name)}
                  onBlur={() => setHovered(null)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    hovered === t.name
                      ? '-translate-y-0.5 border-leaf-500 bg-leaf-500 text-white shadow-glow'
                      : t.hq
                        ? 'border-navy-700 bg-navy-700 text-white'
                        : 'border-navy-700/10 bg-white text-navy-700 shadow-sm hover:border-navy-700/25'
                  }`}
                >
                  <MapPin className={`h-3.5 w-3.5 ${hovered === t.name || t.hq ? 'text-white' : 'text-leaf-500'}`} />
                  {t.name}
                  {t.hq && <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider">Home base</span>}
                </button>
              </motion.li>
            ))}
          </motion.ul>
          <p className="mt-6 text-sm text-slate-500">Not listed? Mention your town in the quote form and we will let you know.</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease }}
          className="relative aspect-[40/38] w-full rounded-[2rem] border border-white bg-white/70 p-3 shadow-lift backdrop-blur sm:p-5"
        >
          <AreaMap hovered={hovered} setHovered={setHovered} />
          <span className="absolute bottom-5 left-5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-slate-500 shadow-sm">
            Stylized, not to scale
          </span>
        </motion.div>
      </div>
    </section>
  );
}
