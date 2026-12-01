import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Wordmark, ease } from './ui.jsx';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#build', label: 'Build Your Clean' },
  { href: '#areas', label: 'Areas' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
];

export function ConceptBanner() {
  return (
    <div className="relative z-50 bg-navy-950 text-[11px] text-white/75 sm:text-xs">
      <p className="container-x flex items-center justify-center gap-2 py-2 text-center">
        <span className="relative hidden h-1.5 w-1.5 shrink-0 sm:inline-flex">
          <span className="absolute inset-0 animate-ping rounded-full bg-leaf-400 opacity-60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-leaf-400" />
        </span>
        <span>
          <strong className="font-semibold tracking-wider text-white">CONCEPT PREVIEW</strong> — free demo built for Local
          Quality Cleaners. Not the official site.
        </span>
      </p>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b border-navy-700/10 bg-white/85 shadow-[0_8px_30px_-20px_rgba(16,58,92,.35)] backdrop-blur-xl' : 'bg-white/0'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Main">
        <a href="#top" aria-label="Local Quality Cleaners, back to top">
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-navy-700' : 'text-slate-500 hover:text-navy-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-navy-700/[0.06]"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#quote" className="btn-green hidden !px-4 !py-2.5 sm:inline-flex">
            Get a Quote <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-700/10 bg-white text-navy-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden border-t border-navy-700/10 bg-white lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3.5 font-display text-lg font-semibold text-navy-700 hover:bg-ice"
                  >
                    {l.label}
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a href="#quote" onClick={() => setOpen(false)} className="btn-green w-full !py-3.5">
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
