import React, { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck,
  BellRing,
  ShieldCheck,
  Network,
} from 'lucide-react';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';

/**
 * Home, section 02: "Better Days. Simpler School Management."
 *
 * Compact interactive showcase with basic neutral card/tag colors
 * and interactive product/campus images.
 *
 * The slides move on by themselves every 5 seconds while the showcase is on screen. Picking a
 * slide (tab, arrows or dots) restarts the 5 seconds; pointing at or focusing the showcase pauses
 * it. Reduced motion: no auto-advance.
 */

const AUTO_ADVANCE_MS = 5000;

const PILLARS = [
  {
    key: 'ops',
    tone: 'blue',
    num: '01',
    tag: 'Operations',
    icon: CalendarCheck,
    title: 'Simplify daily operations',
    text: 'Manage schedules, attendance, fees and staff workflows together.',
    image: '/images/home/daily-operations-1280w.webp',
    srcSet: '/images/home/daily-operations-768w.webp 768w, /images/home/daily-operations-1280w.webp 1280w',
    fit: 'cover',
    pos: '50% 40%',
    alt: 'A teacher helping smiling students work together on a laptop in a classroom',
  },
  {
    key: 'families',
    tone: 'primary',
    num: '02',
    tag: 'Communication',
    icon: BellRing,
    title: 'Keep families informed',
    text: 'Share important updates and arrival notifications with parents.',
    image: '/images/home/families-informed-1280w.webp',
    srcSet: '/images/home/families-informed-768w.webp 768w, /images/home/families-informed-1280w.webp 1280w',
    fit: 'cover',
    pos: '50% 35%',
    alt: 'A smiling parent checking a school update on her phone with her daughter at school pickup, while a staff member looks on',
  },
  {
    key: 'pickup',
    tone: 'green',
    num: '03',
    tag: 'Safety',
    icon: ShieldCheck,
    title: 'Safer arrivals & pickups',
    text: 'Monitor student check-ins, check-outs and authorized pickups.',
    image: '/images/home/safer-arrivals-1280w.webp',
    srcSet: '/images/home/safer-arrivals-768w.webp 768w, /images/home/safer-arrivals-1280w.webp 1280w',
    fit: 'cover',
    pos: '50% 30%',
    alt: 'A smiling staff member with a tablet checking in a student at the school entrance, with her mother beside her',
  },
  {
    key: 'growth',
    tone: 'yellow',
    num: '04',
    tag: 'Scale',
    icon: Network,
    title: 'Stay in control as you grow',
    text: 'Oversee one campus or multiple branches from a central dashboard.',
    image: '/images/home/stay-in-control-1280w.webp',
    srcSet: '/images/home/stay-in-control-768w.webp 768w, /images/home/stay-in-control-1280w.webp 1280w',
    fit: 'cover',
    pos: '50% 50%',
    alt: 'Three school campuses connected to one central hub, shown over an aerial view of a green city',
  },
];

export default function SchoolDayBenefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = PILLARS[activeIndex];
  const ActiveIcon = active.icon;

  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % PILLARS.length);

  // Auto-advance every 5s; the timer restarts whenever the slide changes.
  const hubRef = useRef(null);
  const inView = useInView(hubRef, { amount: 0.3 });
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduceMotion || paused || !inView) return undefined;
    const t = setTimeout(() => setActiveIndex((prev) => (prev + 1) % PILLARS.length), AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [activeIndex, paused, inView, reduceMotion]);

  const fadeUp = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="school-day"
      aria-labelledby="school-day-heading"
      className="relative w-full overflow-hidden bg-white dark:bg-[#0B0F19] py-7 sm:py-8 lg:py-10 font-sans transition-colors duration-200"
    >
      <Container>
        {/* Compact centered header */}
        <m.div className="mx-auto max-w-5xl text-center" {...fadeUp}>
          <p className={`mx-auto mb-2 inline-flex rounded-full px-3 py-0.5 text-[11.5px] font-semibold ${TONES.green.chip}`}>
            A Better School Experience
          </p>
          <h2
            id="school-day-heading"
            className="text-[26px] font-extrabold leading-[1.14] tracking-tight text-[#171936] [text-wrap:balance] dark:text-white sm:text-[32px] lg:text-[36px]"
          >
            Better Days.{' '}
            <span className="text-[#4F46E5] dark:text-indigo-400">Simpler School Management.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-4xl text-[14px] leading-relaxed text-[#62677A] [text-wrap:pretty] dark:text-slate-400 sm:text-[15px]">
            Pappa.ai makes everyday school life easier for everyone.
          </p>
        </m.div>

        {/* Compact Interactive Hub with basic neutral card colors */}
        <m.div
          ref={hubRef}
          {...fadeUp}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
          className="mt-5 sm:mt-6 mx-auto max-w-5xl pappa-glass rounded-[22px] bg-[#F8F9FC]/80 dark:bg-[#111827] p-2 sm:p-2.5 shadow-[0_14px_38px_-26px_rgba(15,23,42,0.18)] dark:shadow-none"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
            {/* Left: 4 compact interactive pillar tabs */}
            <div
              role="tablist"
              aria-label="School day connected workflows"
              className="lg:col-span-6 flex flex-col justify-between gap-1.5"
            >
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = idx === activeIndex;
                const t = TONES.primary;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onPointerEnter={() => setActiveIndex(idx)}
                    onTouchStart={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-2 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                      isActive
                        ? `bg-white dark:bg-[#1E293B] border ${t.border} shadow-[0_6px_20px_-10px_rgba(15,23,42,0.2)] dark:shadow-none`
                        : 'bg-transparent border border-transparent hover:bg-white/80 dark:hover:bg-slate-800/60 hover:border-slate-300'
                    }`}
                  >
                    {/* Primary indigo icon badge on active/hover */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                        isActive
                          ? `${t.solid} shadow-xs scale-105`
                          : `${t.icon} group-hover:scale-105`
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} aria-hidden="true" />
                    </span>

                    {/* Title + concise subtitle */}
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-[14.5px] sm:text-[15px] font-bold tracking-tight transition-colors ${
                          isActive
                            ? t.text
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {pillar.title}
                      </span>
                      <p className="mt-0.5 text-[12px] sm:text-[12.5px] leading-snug text-slate-500 dark:text-slate-400">
                        {pillar.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Basic neutral card with interactive image */}
            <div className="lg:col-span-6 flex">
              <div className="relative flex w-full flex-col overflow-hidden rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white">
                {/* Interactive image (hover zoom, click to advance) */}
                
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={`${active.title} — click to view next workflow`}
                  className="group relative z-10 flex h-[220px] w-full lg:flex-1 cursor-pointer items-center justify-center overflow-hidden bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400 sm:h-[260px] lg:h-auto lg:min-h-[240px]"
                >
                  <span className={`pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-[0_4px_12px_-4px_rgba(23,25,54,0.35)] ${TONES.primary.chip}`}>
                    <ActiveIcon className="h-3 w-3" aria-hidden="true" />
                    <span>{active.tag}</span>
                  </span>
                  <AnimatePresence mode="wait">
                    <m.picture
                      key={active.key}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      // Out of the layout flow, so every slide keeps the same card height.
                      className="absolute inset-0 block h-full w-full"
                    >
                      <img
                        src={active.image}
                        srcSet={active.srcSet}
                        sizes={active.srcSet ? '(min-width: 1024px) 580px, 100vw' : undefined}
                        alt={active.alt}
                        loading="lazy"
                        className={`h-full w-full ${active.fit === 'contain' ? 'object-contain object-center mix-blend-multiply dark:mix-blend-normal' : 'object-cover'} transition-transform duration-500 ease-out group-hover:scale-[1.04] select-none`}
                        // Inline so it beats the global `img { height: auto }` reset; photos fill the box.
                        style={{ height: '100%', objectPosition: active.pos }}
                      />
                    </m.picture>
                  </AnimatePresence>
                </button>

              </div>
            </div>
          </div>
        </m.div>
      </Container>
    </section>
  );
}
