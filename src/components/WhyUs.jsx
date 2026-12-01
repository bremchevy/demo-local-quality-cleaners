import { motion } from 'framer-motion';
import { ClipboardCheck, MapPinned, CalendarCheck2 } from 'lucide-react';
import { SectionHeading, ease } from './ui.jsx';

const ITEMS = [
  {
    icon: ClipboardCheck,
    title: 'Thorough checklists',
    body: 'Every visit follows the same written standard, room by room, so quality does not depend on who shows up or what day it is.',
    stat: 'Same standard',
  },
  {
    icon: MapPinned,
    title: 'Local & accountable',
    body: 'Hartford County based and Middletown rooted. You are dealing with a local team that cares about its name in town.',
    stat: 'Hartford County',
  },
  {
    icon: CalendarCheck2,
    title: 'Easy booking',
    body: 'Build your clean, see an estimate and request a quote online in under a minute. No phone tag, no waiting for a callback to get a number.',
    stat: 'Quote online',
  },
];

export default function WhyUs() {
  return (
    <section className="relative bg-white py-24 lg:py-32" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading center eyebrow="Why Local Quality Cleaners" title={<span id="why-title">A cleaner you do not have to check up on.</span>} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-3">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease, delay: i * 0.1 }}
                className="group relative bg-white p-8 transition-colors duration-300 hover:bg-ice sm:p-10"
              >
                <span className="font-display text-xs font-semibold text-slate-300">0{i + 1}</span>
                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-700 text-white shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-leaf-500">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-7 text-xl font-bold">{it.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{it.body}</p>
                <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-leaf-600">
                  <span className="h-px w-6 bg-leaf-500 transition-all duration-300 group-hover:w-10" />
                  {it.stat}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
