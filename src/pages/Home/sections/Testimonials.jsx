import React, { useCallback, useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { User, Users } from 'lucide-react';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';

/**
 * Home: "Hear from Our Users". Compact quote cards: the quote, a divider and the person.
 *
 * It adapts to how many testimonials there are, so new ones are just new entries in ITEMS:
 *  - Up to 3: all shown at once. On large screens side by side, the middle card facing forward with a
 *    soft lavender-pink fill and the outer two turned slightly toward it; stacked on smaller screens.
 *  - 4 or more: a carousel in the same style. The featured card sits in the middle with one on each
 *    side; it moves on every 5 seconds (paused on hover, keyboard focus or when off screen), and
 *    clicking a side card or pressing the arrow keys moves it too. On phones one card shows at a
 *    time with its neighbors peeking at the edges.
 */

// avatar: photo in /images/testimonials/ (cropped from content/role-photos/); the icon shows if it fails to load.
const ITEMS = [
  {
    role: 'Teacher', Icon: User, avatar: '/images/testimonials/teacher.webp', school: 'Acton Tamil School',
    quote: 'I save so much time using the app to take attendance and manage my class. The grade tracking system is a huge help!',
  },
  {
    role: 'Admin', Icon: User, avatar: '/images/testimonials/admin.webp', school: 'Acton Tamil School',
    quote: 'Pappa.ai has made managing our school much easier. It’s user-friendly and parents love the real-time updates.',
  },
  {
    role: 'Parent', Icon: Users, avatar: '/images/testimonials/parent.webp', school: 'Acton Tamil School',
    quote: 'I love how I can check my child’s attendance and grades instantly. The authorized pickups feature makes me feel much safer.',
  },
];

const INTERVAL = 5000;
const TILT = 14; // degrees the side cards turn toward the middle (large screens)

const CARD_BASE = 'flex w-full flex-col rounded-[22px] p-5 sm:p-6 dark:bg-[#161B26]';
const CARD_FEATURED =
  'bg-[linear-gradient(165deg,#FFFFFF_0%,#FBF0FF_45%,#F1ECFF_100%)] shadow-[0_30px_54px_-30px_rgba(124,58,237,0.5),0_10px_22px_-14px_rgba(23,25,54,0.12)] ring-1 ring-white/80';
const CARD_SIDE = 'bg-white shadow-[0_24px_44px_-30px_rgba(79,70,229,0.4),0_8px_18px_-14px_rgba(23,25,54,0.12)] ring-1 ring-[#EEEDFB]';

function Avatar({ src, Icon }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F1F0FF] text-[#4F46E5] ring-2 ring-white dark:bg-indigo-500/25 dark:text-indigo-200 dark:ring-slate-700">
      {failed ? (
        <Icon className="h-5 w-5" aria-hidden="true" />
      ) : (
        <img src={src} alt="" width={104} height={104} loading="lazy" className="h-full w-full object-cover" style={{ height: '100%' }} onError={() => setFailed(true)} />
      )}
    </span>
  );
}

function CardBody({ item }) {
  const { role, Icon, avatar, school, quote } = item;
  return (
    <>
      <blockquote className="flex-1">
        <p className="text-[14.5px] leading-relaxed text-[#171936] sm:text-[15px] dark:text-slate-200">&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-[#ECEAF5] pt-4 dark:border-slate-700">
        <Avatar src={avatar} Icon={Icon} />
        <span className="h-8 w-px bg-[#E9EAF2] dark:bg-slate-600" aria-hidden="true" />
        <span>
          <span className="block text-[15px] font-extrabold text-[#171936] dark:text-white">{role}</span>
          <span className="block text-[13px] text-[#62677A] dark:text-slate-300">{school}</span>
        </span>
      </figcaption>
    </>
  );
}

/** Up to three testimonials: all visible. */
function StaticCards({ rise }) {
  const n = ITEMS.length;
  return (
    <div className={`mx-auto mt-7 grid max-w-xl items-stretch gap-4 lg:max-w-5xl lg:gap-7 ${n === 3 ? 'lg:grid-cols-3' : n === 2 ? 'lg:grid-cols-2' : ''}`}>
      {ITEMS.map((item, i) => {
        const place = n === 3 ? ['left', 'center', 'right'][i] : 'center';
        return (
          <m.div key={item.role + i} {...rise(i * 0.1)} className="flex lg:[perspective:1200px]">
            <figure
              className={`${CARD_BASE} transition-[transform,box-shadow] duration-500 ease-out motion-reduce:transition-none ${
                place === 'center'
                  ? `${CARD_FEATURED} lg:hover:-translate-y-1`
                  : `${CARD_SIDE} ${place === 'left' ? 'lg:[transform:rotateY(14deg)] lg:hover:[transform:rotateY(6deg)]' : 'lg:[transform:rotateY(-14deg)] lg:hover:[transform:rotateY(-6deg)]'}`
              }`}
            >
              <CardBody item={item} />
            </figure>
          </m.div>
        );
      })}
    </div>
  );
}

/** Four or more testimonials: a carousel with the featured card in the middle. */
function Carousel() {
  const reduce = useReducedMotion();
  const N = ITEMS.length;
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const inView = useInView(wrapRef, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [geo, setGeo] = useState({ wide: true, cw: 360 });
  const [tallest, setTallest] = useState(0);
  const prevOffsets = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const update = () => {
      const w = el.clientWidth;
      setGeo(w >= 900 ? { wide: true, cw: Math.min(370, Math.round(w * 0.33)) } : { wide: false, cw: Math.min(380, Math.round(w * 0.8)) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Every card is as tall as the tallest one; the stage fits it.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const bodies = [...el.querySelectorAll('[data-card-body]')];
    // Content height (measured without stretching) plus the card padding.
    const update = () => setTallest(Math.max(...bodies.map((b) => { const cs = getComputedStyle(b.parentElement); return b.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); })));
    update();
    const ro = new ResizeObserver(update);
    bodies.forEach((b) => ro.observe(b));
    return () => ro.disconnect();
  }, [geo.cw]);

  const go = useCallback((target, d) => {
    setDir(d);
    setActive(((target % N) + N) % N);
  }, [N]);

  useEffect(() => {
    if (reduce || paused || !inView) return undefined;
    const t = setInterval(() => go(active + 1, 1), INTERVAL);
    return () => clearInterval(t);
  }, [reduce, paused, inView, active, go]);

  const offsetOf = (i) => {
    const rel = (((i - active) % N) + N) % N;
    return rel > Math.floor(N / 2) ? rel - N : rel;
  };
  const { wide, cw } = geo;
  const gap = wide ? 26 : 14;
  const sideScale = wide ? 0.94 : 0.9;
  const xOf = (o) => {
    if (o === 0) return 0;
    const s = Math.sign(o);
    const step = cw / 2 + (cw * sideScale) / 2 + gap;
    return s * (step + (Math.abs(o) - 1) * (cw * sideScale + gap));
  };
  const visible = (o) => Math.abs(o) <= 1;
  const spring = reduce ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 20, mass: 0.9 };

  const offsets = ITEMS.map((_, i) => offsetOf(i));
  const prev = prevOffsets.current;
  useEffect(() => {
    prevOffsets.current = offsets;
  });

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, -1); }
  };

  return (
    <div
      ref={wrapRef}
      className="relative mt-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKey}
    >
      <div
        ref={stageRef}
        className="relative overflow-hidden max-sm:-mx-4"
        style={{
          height: (tallest || 260) + 64,
          WebkitMaskImage: wide ? 'linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)' : undefined,
          maskImage: wide ? 'linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)' : undefined,
        }}
      >
        {ITEMS.map((item, i) => {
          const o = offsets[i];
          const featured = o === 0;
          const was = prev ? prev[i] : o;
          // It also counts as wrapping when a parked (hidden) card comes into view.
          const wrapped = Math.abs(o - was) > 1 || (!visible(was) && visible(o));
          const target = {
            scale: featured ? 1 : visible(o) ? sideScale : 0.85,
            rotateY: wide && Math.abs(o) === 1 ? (o < 0 ? TILT : -TILT) : 0,
            opacity: featured ? 1 : visible(o) ? 1 : 0,
          };
          // A card that wraps around comes in from just beyond its new place, or slides out past its old one, while invisible.
          let animate = { ...target, x: xOf(o) };
          if (wrapped && !reduce) {
            animate = visible(o)
              ? { ...target, x: [xOf(o + dir), xOf(o)], opacity: [0, target.opacity] }
              : { ...target, x: xOf(was - dir) };
          }
          return (
            <m.div
              key={item.role + i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}: ${item.role}`}
              aria-hidden={!featured}
              onClick={!featured && visible(o) ? () => go(i, o > 0 ? 1 : -1) : undefined}
              className={`absolute left-1/2 top-5 flex ${!featured && visible(o) ? 'cursor-pointer' : ''}`}
              style={{ width: cw, height: tallest || undefined, marginLeft: -cw / 2, zIndex: featured ? 3 : visible(o) ? 2 : 1, transformPerspective: 1200 }}
              initial={false}
              animate={animate}
              transition={spring}
            >
              <figure className={`${CARD_BASE} h-full ${featured ? CARD_FEATURED : CARD_SIDE} transition-shadow duration-500`}>
                <div data-card-body className="flex flex-col">
                  <CardBody item={item} />
                </div>
              </figure>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();

  const rise = (d = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#FAFAFF_0%,#F4F3FF_100%)] py-6 font-sans sm:py-8 lg:py-9 dark:bg-[#0E1220]"
    >
      <Container className="relative">
        <m.div className="mx-auto max-w-3xl text-center" {...rise()}>
          <span className={`mb-2.5 inline-flex items-center rounded-full px-4 py-1.5 text-[13.5px] font-bold ${TONES.red.chip}`}>
            Testimonials
          </span>
          <h2 id="testimonials-heading" className="text-[28px] font-extrabold leading-[1.12] tracking-tight text-[#171936] sm:text-[36px] lg:text-[40px] dark:text-white">
            Hear from <span className="text-[#4F46E5] dark:text-indigo-400">Our Users</span>
          </h2>
          <p className="mt-2 text-[14.5px] text-[#62677A] sm:text-[16px] dark:text-slate-300">
            See how schools, staff and families use Pappa.ai in their everyday work.
          </p>
        </m.div>

        {ITEMS.length > 3 ? <Carousel /> : <StaticCards rise={rise} />}
      </Container>
    </section>
  );
}
