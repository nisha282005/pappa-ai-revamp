import React, { useCallback, useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { Building2, Presentation, Users, HeartHandshake } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import IconTile from '../../../components/common/IconTile';

/**
 * Home, section 05: "Built around your school community."
 *
 * A role-based card carousel. The active card is large and centered; the previous and next cards
 * peek out behind it. Slides soon after scrolling into view, then every 5s; pauses for keyboard focus / when off-screen.
 * Clicking a neighboring card (or the keyboard arrow keys) also moves it. On phones the cards are
 * product-card style: each card is as tall as its own content, with the neighbors peeking at the edges.
 *
 * Photos live in /public/images/community/ and are listed in SLIDES, so swapping one is a
 * one-line change.
 */

const SLIDES = [
  {
    id: 'administrator', tone: 'blue', role: 'Administrator', Icon: Building2,
    headline: 'Lead with clarity.',
    text: 'Manage school operations, users and permissions across campuses.',
    img: '/images/community/administrator.webp', imgW: 500, imgH: 600, pos: '50% 22%',
    alt: 'A smiling school administrator in glasses and a navy blazer, working on a laptop',
  },
  {
    id: 'teacher', tone: 'yellow', role: 'Teacher', Icon: Presentation,
    headline: 'Focus on the classroom.',
    text: 'Take attendance, view schedules, request leave and log hours from your phone.',
    img: '/images/community/teacher.webp', imgW: 500, imgH: 600, pos: '50% 22%',
    alt: 'A smiling teacher in glasses holding an open book in front of a chalkboard',
  },
  {
    id: 'parent', tone: 'green', role: 'Parent', Icon: Users,
    headline: 'Stay close to every school day.',
    text: 'Follow attendance, receive updates, pay fees and arrange pickups.',
    img: '/images/community/parent.webp', imgW: 500, imgH: 600, pos: '50% 22%',
    alt: 'Smiling parents and their daughter looking at a phone together',
  },
  {
    id: 'staff', tone: 'red', role: 'Staff & Volunteers', Icon: HeartHandshake,
    headline: 'Make every contribution count.',
    text: 'View assigned sessions, check in and submit hours for approval.',
    img: '/images/community/staff.webp', imgW: 500, imgH: 600, pos: '50% 22%',
    alt: 'A smiling staff member with a lanyard, holding a clipboard',
  },
];
const N = SLIDES.length;
const INTERVAL = 5000; // slides every 5s while the section is on screen
const FIRST_SLIDE = 700; // first slide this soon after the section scrolls into view

// Card geometry per breakpoint (stage width -> layout).
function geometry(stageW) {
  if (stageW < 640) {
    // Phones: product-card style (photo on top, text below), with the neighbors peeking at both edges.
    const cw = Math.min(Math.round(stageW * 0.74), 320);
    return { kind: 'mobile', cw, ch: 320 }; // ch is only a fallback; cards size to their content
  }
  if (stageW < 1024) return { kind: 'tablet', cw: Math.min(470, Math.round(stageW * 0.6)), ch: 200 };
  return { kind: 'desktop', cw: Math.min(500, Math.round(stageW * 0.42)), ch: 200 };
}

export default function SchoolCommunity() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1); // 1 = moving forward, -1 = backward (decides which side the hidden card parks on)
  const [paused, setPaused] = useState(false);
  const [geo, setGeo] = useState({ kind: 'desktop', cw: 500, ch: 200 });
  const [tallest, setTallest] = useState(0); // phones: height of the tallest card, so the stage fits it

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const update = () => setGeo(geometry(el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || geo.kind !== 'mobile') return undefined;
    const cards = [...el.querySelectorAll('article')];
    const update = () => setTallest(Math.max(...cards.map((c) => c.offsetHeight)));
    update();
    const ro = new ResizeObserver(update);
    cards.forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [geo.kind, geo.cw]);

  const go = useCallback((target, forced) => {
    setActive((cur) => {
      const next = ((target % N) + N) % N;
      if (next === cur) return cur;
      let d = forced;
      if (d === undefined) {
        const fwd = (next - cur + N) % N;
        d = fwd <= N / 2 ? 1 : -1;
      }
      setDir(d);
      return next;
    });
  }, []);
  const next = useCallback(() => go(active + 1, 1), [go, active]);
  const prev = useCallback(() => go(active - 1, -1), [go, active]);

  // Auto-advance. Each time the section scrolls into view it slides almost at once (FIRST_SLIDE),
  // so visitors see straight away that it is a carousel; after that every 5s. Off for reduced
  // motion; paused for keyboard focus or when scrolled out of view.
  const justEnteredRef = useRef(false);
  useEffect(() => {
    if (!inView) justEnteredRef.current = true;
  }, [inView]);
  useEffect(() => {
    if (reduceMotion || paused || !inView) return undefined;
    const delay = justEnteredRef.current ? FIRST_SLIDE : INTERVAL;
    justEnteredRef.current = false;
    const t = setTimeout(() => {
      setDir(1);
      setActive((a) => (a + 1) % N);
    }, delay);
    return () => clearTimeout(t);
  }, [reduceMotion, paused, inView, active]);

  // Signed offset of card i from the active one. The hidden fourth card parks on the side we are
  // traveling away from, so cards never fly across the stage.
  const offsetOf = (i) => {
    const d = i - active;
    return dir >= 0 ? ((((d + 2) % N) + N) % N) - 2 : ((((d + 1) % N) + N) % N) - 1;
  };

  const { kind, cw, ch } = geo;
  const mobile = kind === 'mobile';
  const spring = reduceMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 110, damping: 20, mass: 0.9 };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  };

  const reveal = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section
      id="school-community"
      ref={sectionRef}
      aria-labelledby="school-community-heading"
      className="relative w-full overflow-hidden bg-[#F8F9FC] py-6 font-sans transition-colors duration-200 sm:py-8 lg:py-10 dark:bg-[#0E1220]"
    >
      <Container className="relative">
        <m.div className="mx-auto max-w-3xl text-center" {...reveal}>
          <p className={`mb-3 inline-flex rounded-full px-3.5 py-1 text-[12.5px] font-bold ${TONES.pink.chip}`}>Our School Community</p>
          <h2 id="school-community-heading" className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#171936] [text-wrap:balance] dark:text-white sm:text-[38px] lg:text-[44px]">
            Built around your <span className="text-[#4F46E5] dark:text-indigo-400">school community.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-[#62677A] [text-wrap:pretty] dark:text-slate-400 sm:text-[17px]">
            Different roles. A shared goal. Pappa.ai brings your entire school community together with the tools they need, in one connected platform.
          </p>
        </m.div>

        {/* Carousel */}
        <div
          className="relative mt-4 sm:mt-6"
          role="region"
          aria-roledescription="carousel"
          aria-label="School community roles"
          // No pause on mouse hover (the cursor often rests here while scrolling); only keyboard focus pauses it.
          onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={onKey}
        >
          <div ref={stageRef} className="relative overflow-hidden max-sm:-mx-4" style={{ height: mobile ? (tallest || ch) + 52 : ch + 68, WebkitMaskImage: mobile ? undefined : 'linear-gradient(to right, transparent 0, #000 10%, #000 90%, transparent 100%)', maskImage: mobile ? undefined : 'linear-gradient(to right, transparent 0, #000 10%, #000 90%, transparent 100%)' }}>
            {SLIDES.map((s, i) => {
              const o = offsetOf(i);
              const isActive = o === 0;
              const near = Math.abs(o) === 1;
              // Neighbor center distance: overlapping behind the active card on wider screens, side by side with a gap on phones.
              const step = mobile ? cw / 2 + (cw * 0.88) / 2 + 12 : cw / 2 + (cw * 0.84) / 2 - cw * 0.16;
              const x = isActive ? 0 : o * (near ? step : step * 1.15);
              const Icon = s.Icon;
              return (
                <m.div
                  key={s.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${N}: ${s.role}`}
                  aria-hidden={!isActive}
                  onClick={!isActive && near ? () => go(i, o > 0 ? 1 : -1) : undefined}
                  className={`absolute left-1/2 top-6 ${!isActive && near ? 'cursor-pointer' : ''}`}
                  style={{ width: cw, height: mobile ? undefined : ch, marginLeft: -cw / 2, zIndex: isActive ? 3 : near ? 2 : 1 }}
                  initial={false}
                  animate={{
                    x,
                    scale: isActive ? 1 : near ? (mobile ? 0.88 : 0.84) : 0.7,
                    opacity: isActive ? 1 : near ? (mobile ? 0.9 : 0.72) : 0,
                  }}
                  transition={spring}
                >
                  <article
                    className={`flex ${mobile ? '' : 'h-full'} w-full overflow-hidden pappa-glass rounded-[24px] bg-white/92 p-2.5 transition-shadow duration-500 dark:border-slate-700 dark:bg-[#111827] sm:p-3 ${mobile ? 'flex-col gap-3' : 'flex-row gap-4 lg:gap-5'} ${isActive ? 'shadow-[0_10px_24px_-14px_rgba(79,70,229,0.28),0_2px_6px_rgba(23,25,54,0.06)]' : 'shadow-[0_6px_16px_-12px_rgba(23,25,54,0.16)]'}`}
                  >
                    {/* Photo */}
                    <div className={`relative shrink-0 overflow-hidden rounded-[16px] bg-[#F1F0FF] ${mobile ? 'h-[170px] w-full' : 'h-full w-[32%]'}`}>
                      <img
                        src={s.img}
                        width={s.imgW}
                        height={s.imgH}
                        alt={s.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 select-none object-cover"
                        // Inline so it beats the global `img { height: auto }` reset.
                        style={{ width: '100%', height: '100%', objectPosition: s.pos }}
                      />
                    </div>

                    {/* Text */}
                    <div className={`flex min-w-0 flex-1 flex-col ${mobile ? 'justify-start px-1.5 pb-1' : 'justify-center pr-1 lg:pr-3'}`}>
                      <div className="mb-2.5 flex items-center gap-2">
                        {!mobile && <IconTile icon={Icon} tone={s.tone} />}
                        <span className={`rounded-full px-3 py-1 text-[12.5px] font-bold ${TONES.primary.chip}`}>{s.role}</span>
                      </div>
                      <h3 className={`font-extrabold leading-[1.15] tracking-tight text-[#171936] dark:text-white ${kind === 'desktop' ? 'text-[22px]' : mobile ? 'text-[17px]' : 'text-[19px]'}`}>
                        {s.headline}
                      </h3>
                      {/* Side cards are faded to 72%, so their text starts darker to stay readable (4.5:1) once faded. */}
                      <p className={`mt-2 leading-relaxed ${isActive ? 'text-[#555A6C]' : 'text-[#3A3E4D]'} dark:text-slate-400 ${kind === 'desktop' ? 'text-[13.5px]' : 'text-[13px]'}`}>{s.text}</p>
                    </div>
                  </article>
                </m.div>
              );
            })}
          </div>

        </div>

      </Container>
    </section>
  );
}
