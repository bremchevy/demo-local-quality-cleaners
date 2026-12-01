import { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </M>
  );
}

export function Divider({ top, bottom, flip = false }) {
  return (
    <div aria-hidden="true" className={`relative -my-px ${top}`}>
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-10 w-full sm:h-14 lg:h-[72px]">
        <polygon points={flip ? '0,0 1440,72 0,72' : '0,72 1440,0 1440,72'} className={bottom} />
      </svg>
    </div>
  );
}

export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#103a5c" />
      <path d="M7.5 15.2 16 8.4l8.5 6.8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m11.2 18.6 3.4 3.4 6.6-6.9" fill="none" stroke="#35b558" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24.5 5.5v3M23 7h3" stroke="#35b558" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ dark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-bold tracking-tight ${dark ? 'text-white' : 'text-navy-700'}`}>
          Local Quality Cleaners
        </span>
        <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-leaf-300' : 'text-leaf-600'}`}>
          Middletown · CT
        </span>
      </span>
    </span>
  );
}

export function AnimatedNumber({ value, prefix = '$', className = '' }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(display, value, {
      duration: 0.6,
      ease,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce]);
  return (
    <span className={`tabular ${className}`}>
      {prefix}
      {display.toLocaleString('en-US')}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, sub, dark = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span className={dark ? 'eyebrow-dark' : 'eyebrow'}>
          <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className={`section-title mt-5 text-balance ${dark ? '!text-white' : ''}`}>{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-navy-100/80' : 'text-slate-600'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
