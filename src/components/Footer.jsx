import { ArrowUpRight } from 'lucide-react';
import { SERVICES, TOWNS } from '../data.js';
import { Wordmark } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100/70">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-center">
          <h2 className="max-w-xl text-balance text-3xl font-bold !text-white sm:text-4xl">Ready for a clean you do not have to double-check?</h2>
          <a href="#build" className="btn-green group !px-6 !py-3.5">
            Build Your Clean <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Wordmark dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              House, office, deep and move-in/move-out cleaning for Middletown and Hartford County, Connecticut.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="font-display text-sm font-semibold text-white">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['#services', 'Services'],
                ['#build', 'Build Your Clean'],
                ['#areas', 'Areas'],
                ['#reviews', 'Reviews'],
                ['#faq', 'FAQ'],
                ['#quote', 'Get a Quote'],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition-colors hover:text-leaf-300">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display text-sm font-semibold text-white">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>{s.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">Service area</p>
            <p className="mt-4 text-sm leading-relaxed">{TOWNS.map((t) => t.name).join(' · ')}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>Concept preview created by Brem Chevy (Zynra Studio). Demo only — no real enquiries are collected.</p>
          <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-white">
            Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}
