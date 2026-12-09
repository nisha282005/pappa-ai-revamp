import React, { useEffect, useRef, useState } from 'react';
import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import { useMediaQuery } from '../../../hooks/useMediaQuery';

/**
 * Home, section 06: "One account. Every institution. Every role you hold."
 *
 * Flat vector styling. Left: chip, heading, description. Right: the Pappa.ai hub inside a dashed
 * ring with five portraits (teacher, administrator, student, parent, staff & volunteers).
 * When the section scrolls into view the portraits spring outward from the hub, then keep
 * orbiting it slowly along the ring (tags stay upright). Replays on re-entry.
 * Phones use the same composition in a smaller, tighter layout (COMPACT).
 * Reduced motion: final positions, no orbit.
 */

// Tag geometry is authored for a 160px photo and scaled by u = photo / 160.
// dx / ty: tag center relative to the photo center. pw / ph: tag width / height.
const PEOPLE = [
  { id: 'teacher', tone: 'yellow', label: 'Teacher', alt: 'A smiling teacher in glasses holding an open book in front of a chalkboard', pw: 149, ph: 47, dx: 5, ty: 62 },
  { id: 'administrator', tone: 'blue', label: 'Administrator', alt: 'A smiling school administrator in glasses and a navy blazer, working on a laptop', pw: 181, ph: 47, dx: 0, ty: 62 },
  { id: 'student', tone: 'green', label: 'Student', alt: 'Smiling students with backpacks outside the school', pw: 130, ph: 47, dx: 0, ty: 62 },
  { id: 'parent', tone: 'primary', label: 'Parent', alt: 'Smiling parents and their daughter looking at a phone together', pw: 137, ph: 47, dx: -1, ty: 62 },
  { id: 'staff', tone: 'grey', label: 'Staff & Volunteers', alt: 'A smiling staff member with a lanyard, holding a clipboard', pw: 169, ph: 64, dx: 5, ty: 62 },
];
const COUNT = PEOPLE.length;
const START = -90; // first portrait starts at the top

const DESKTOP = { W: 770, H: 572, CX: 385, CY: 286, rx: 290, ry: 200, photo: 160, hub: 190, font: 17, hubLogo: 54, hubText: 24 };
const COMPACT = { W: 360, H: 480, CX: 180, CY: 240, rx: 118, ry: 168, photo: 88, hub: 104, font: 11, hubLogo: 30, hubText: 14 };

const rad = (deg) => (deg * Math.PI) / 180;

function Orbiter({ p, i, cfg, angle, spread, reduceMotion }) {
  const { photo, font, CX, CY, rx, ry } = cfg;
  const u = photo / 160;
  const phase = START + (i * 360) / COUNT;

  const x = useTransform([angle, spread], ([a, s]) => s * rx * Math.cos(rad(a + phase)));
  const y = useTransform([angle, spread], ([a, s]) => s * ry * Math.sin(rad(a + phase)));
  const scale = useTransform(spread, [0, 1], [0.2, 1]);
  const opacity = useTransform(spread, [0, 0.25], [0, 1], { clamp: true });
  const tagOpacity = useTransform(spread, [0.7, 1], [0, 1], { clamp: true });
  const tagScale = useTransform(spread, [0.7, 1], [0.7, 1], { clamp: true });

  const pw = p.pw * u;
  const ph = p.ph * u;

  return (
    <m.div
      className="absolute"
      style={{ left: CX - photo / 2, top: CY - photo / 2, width: photo, height: photo, x, y, scale, opacity, willChange: 'transform', backfaceVisibility: 'hidden' }}
    >
      <img
        src={`/images/one-account/${p.id}.webp`}
        width={264}
        height={264}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 select-none rounded-full ring-[3px] ring-white"
        style={{ width: photo, height: photo }}
      />
      <m.div
        /* Solid tag (no backdrop-filter): a blurred glass tag moving every frame flickers. */
        className="absolute flex items-center justify-center rounded-full border border-[#E4E2FF] bg-white text-center text-[#171936] shadow-[0_10px_24px_-14px_rgba(79,70,229,0.35)] dark:border-slate-700 dark:bg-[#111827] dark:text-white"
        style={{
          left: photo / 2 + p.dx * u - pw / 2,
          top: photo / 2 + p.ty * u - ph / 2,
          width: pw,
          height: ph,
          paddingInline: font * 0.5,
          opacity: reduceMotion ? 1 : tagOpacity,
          scale: reduceMotion ? 1 : tagScale,
        }}
      >
        <span className="font-bold leading-tight" style={{ fontSize: font }}>{p.label}</span>
      </m.div>
    </m.div>
  );
}

function Stage({ cfg, reduceMotion }) {
  const { W, H, CX, CY, rx, ry, hub } = cfg;
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);
  const inView = useInView(wrapRef, { amount: 0.35 });
  // Looser check for the orbit: it only needs to run while some of the stage is on (or near) screen.
  const onScreen = useInView(wrapRef, { margin: '200px 0px' });

  const angle = useMotionValue(0);
  const spread = useMotionValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const update = () => setScale(Math.min(1, el.clientWidth / W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);

  // Slow, continuous orbit. Paused while the stage is off screen (it would otherwise update
  // every frame for nothing); it resumes from the same angle when the stage comes back.
  useEffect(() => {
    if (reduceMotion || !onScreen) return undefined;
    const from = angle.get() % 360;
    const controls = animate(angle, [from, from + 360], { duration: 90, ease: 'linear', repeat: Infinity });
    return () => controls.stop();
  }, [angle, reduceMotion, onScreen]);

  // Spread out from the hub whenever the section scrolls into view; gather back when it leaves
  useEffect(() => {
    if (reduceMotion) return undefined;
    const controls = animate(spread, inView ? 1 : 0, inView
      ? { type: 'spring', stiffness: 40, damping: 13, mass: 1 }
      : { duration: 0.3 });
    return () => controls.stop();
  }, [inView, spread, reduceMotion]);

  const ringLen = useTransform(spread, [0, 1], [0, 1], { clamp: true });
  const hubScale = useTransform(spread, [0, 1], [0.6, 1], { clamp: true });
  const hubOpacity = useTransform(spread, [0, 0.4], [0, 1], { clamp: true });

  return (
    <div ref={wrapRef} className="relative mx-auto w-full" style={{ height: H * scale, maxWidth: W }}>
      <div
        className="absolute left-1/2 top-0"
        style={{ width: W, height: H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: 'top center' }}
        role="group"
        aria-labelledby="one-account-heading"
      >
        {/* Soft lavender wash behind the hub */}
        <div aria-hidden="true" className="pointer-events-none absolute rounded-full" style={{ left: CX - W * 0.32, top: CY - H * 0.36, width: W * 0.64, height: H * 0.72, background: 'radial-gradient(ellipse, rgba(224,222,255,0.85) 0%, rgba(241,240,255,0.5) 50%, rgba(241,240,255,0) 72%)' }} />

        {/* Dashed ring */}
        <svg className="pointer-events-none absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden="true">
          <m.ellipse
            cx={CX} cy={CY} rx={rx} ry={ry}
            stroke="#4F46E5" strokeOpacity="0.35" strokeWidth={cfg.photo < 120 ? 1.5 : 2} strokeDasharray={cfg.photo < 120 ? '5 7' : '7 9'} strokeLinecap="round"
            style={{ pathLength: ringLen }}
          />
        </svg>

        {/* Hub */}
        <m.div className="absolute" style={{ left: CX - hub / 2, top: CY - hub / 2, width: hub, height: hub, scale: hubScale, opacity: hubOpacity }}>
          <div
            className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#E4E2FF] bg-white text-center dark:border-slate-700 dark:bg-[#111827]"
            style={{ boxShadow: `0 0 0 ${cfg.photo < 120 ? 8 : 14}px rgba(241,240,255,0.8)` }}
          >
            <picture>
              <img src="/images/logo/pappa-logo-mark.webp" width={144} height={192} alt="" className="block w-auto" style={{ height: cfg.hubLogo }} />
            </picture>
            <span className="mt-1.5 font-extrabold tracking-tight text-[#171936] dark:text-white" style={{ fontSize: cfg.hubText }}>Pappa.ai</span>
          </div>
        </m.div>

        {/* Orbiting portraits + tags */}
        {PEOPLE.map((p, i) => (
          <Orbiter key={p.id} p={p} i={i} cfg={cfg} angle={angle} spread={spread} reduceMotion={reduceMotion} />
        ))}
      </div>
    </div>
  );
}

export default function OneAccount() {
  const reduceMotion = useReducedMotion();
  const isPhone = useMediaQuery('(max-width: 639.98px)');

  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section
      id="one-account"
      aria-labelledby="one-account-heading"
      className="relative w-full overflow-hidden bg-white py-6 font-sans transition-colors duration-200 sm:py-8 lg:py-10 dark:bg-[#0B0F19]"
    >

      <Container className="relative">
        <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6 xl:gap-10">
          <m.div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left" {...reveal()}>
            <span className={`mb-3 inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-bold sm:mb-5 sm:px-4 sm:py-2 sm:text-[14px] ${TONES.yellow.chip}`}>
              One Account
            </span>
            <h2 id="one-account-heading" className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#171936] dark:text-white sm:text-[44px] lg:text-[46px] xl:text-[54px]">
              One account.<br />
              Every institution.<br />
              <span className="text-[#4F46E5] dark:text-indigo-400">Every role you hold.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-[#62677A] [text-wrap:pretty] sm:mt-5 sm:text-[17px] lg:mx-0 dark:text-slate-400">
              Access all your schools, roles and responsibilities with a single Pappa.ai account. Switch easily, stay connected and get more done.
            </p>
          </m.div>

          <div className="min-w-0">
            <Stage key={isPhone ? 'compact' : 'desktop'} cfg={isPhone ? COMPACT : DESKTOP} reduceMotion={reduceMotion} />
          </div>
        </div>
      </Container>
    </section>
  );
}
