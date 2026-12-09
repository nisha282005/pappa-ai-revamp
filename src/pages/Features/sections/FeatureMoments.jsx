import React from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ChevronRight } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';

/**
 * Features page body: three real school moments. Each row has a picture on the left, and on
 * the right a moment tag, a heading, and "The Challenge" -> "With Pappa.ai" cards. Ends with a
 * "See the Full Experience" demo banner.
 * Interactive: as each moment scrolls into view the picture slides in from the left and the tag,
 * heading and cards from the right, one after the other. The picture zooms in gently on hover, the
 * cards lift on hover, and the arrow between them nudges forward. Reduced motion turns these off.
 */

const MOMENTS = [
  {
    id: 'academics',
    tone: 'teal',
    tag: 'During the School Day',
    title: 'Keep academic activities on track.',
    challenge: 'Schedule changes and updates can quickly cause confusion.',
    solution: 'Manage class schedules, attendance and learning activities in one place, so everyone stays in sync.',
    alt: 'A smiling teacher working on a laptop in front of a class schedule board',
  },
  {
    id: 'pickup',
    tone: 'orange',
    tag: 'At Pickup Time',
    title: 'Ensure a safe and smooth student handover.',
    challenge: 'Verifying the right person and recording pickups can be time-consuming.',
    solution: 'Manage authorized pickups, verify in real time and keep a secure handover record.',
    alt: 'A smiling staff member checking a tablet at the school gate as a mother and her daughter wait at pickup',
  },
  {
    id: 'campuses',
    tone: 'green',
    tag: 'As Your School Grows',
    title: 'Manage more campuses with ease.',
    challenge: 'More campuses, people and daily activities can be hard to coordinate.',
    solution: 'Get a central view of all your campuses and manage everyday operations in one place.',
    alt: 'A modern school campus with location pins linking it to two more campuses in the distance',
  },
];

const EASE = [0.22, 1, 0.36, 1];

// The picture: a soft drop shadow, and a gentle zoom on hover.
// On large screens it is exactly as tall as the text beside it; below that it keeps a 16:10 shape.
function MomentImage({ id, alt }) {
  return (
    <div className="group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[#F1F0FF] lg:aspect-auto lg:h-full shadow-[0_24px_48px_-20px_rgba(23,25,54,0.28),0_10px_22px_-12px_rgba(79,70,229,0.22)] ring-1 ring-[#E6E3FB] transition-shadow duration-500 hover:shadow-[0_32px_60px_-20px_rgba(23,25,54,0.34),0_14px_28px_-12px_rgba(79,70,229,0.3)] dark:bg-[#151A2E] dark:ring-slate-700">
      <img
        src={`/images/features/moments/${id}.webp`}
        alt={alt}
        width={688}
        height={480}
        loading={id === MOMENTS[0].id ? 'eager' : 'lazy'}
        draggable="false"
        className="absolute inset-0 select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

function Moment({ m: { id, tone, tag, title, challenge, solution, alt }, last }) {
  const reduce = useReducedMotion();
  const t = TONES[tone];
  // Scroll-in: the picture slides in from the left, the tag, heading and cards from the right, one after another.
  const slide = (from, delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, x: from === 'left' ? -56 : 56 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.75, delay, ease: EASE } };

  return (
    <article
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`grid items-center gap-7 lg:items-stretch py-9 sm:py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 xl:gap-14 ${last ? '' : 'border-b border-[#ECEAF7] dark:border-slate-800'}`}
    >
      <m.div {...slide('left')} className="lg:h-full">
        <MomentImage id={id} alt={alt} />
      </m.div>

      <div>
        <m.div {...slide('right', 0.05)} className="flex items-center">
          <span className={`inline-flex rounded-full px-3.5 py-1 text-[12.5px] font-bold ${t.chip}`}>{tag}</span>
        </m.div>
        <m.h2
          {...slide('right', 0.12)}
          id={`${id}-heading`}
          className="mt-4 whitespace-nowrap text-[min(26px,calc((100vw-32px)*0.048))] font-extrabold leading-[1.16] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[min(30px,calc((100vw-64px)*0.048))] lg:whitespace-nowrap lg:text-[25px] xl:text-[30px] 2xl:text-[32px] dark:text-white"
        >
          {title}
        </m.h2>

        <div className="mt-6 grid items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <m.div
            {...slide('right', 0.22)}
            className="h-full rounded-[18px] border border-[#FBDDDA] bg-[#FFF6F5] p-4 shadow-[0_14px_30px_-20px_rgba(238,68,63,0.35)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(238,68,63,0.5)] sm:p-5 dark:border-red-500/20 dark:bg-red-500/5"
          >
            <h3 className="text-[15px] font-bold text-[#B42318] dark:text-red-300">The Challenge</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#394050] dark:text-slate-300">{challenge}</p>
          </m.div>
          <span className="flex items-center justify-center">
            <m.span
              aria-hidden="true"
              animate={reduce ? undefined : { x: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-9 w-9 rotate-90 items-center justify-center rounded-full bg-white text-[#5048E5] shadow-[0_6px_16px_-8px_rgba(79,70,229,0.6)] ring-1 ring-[#E6E3FB] sm:rotate-0 dark:bg-[#111827] dark:ring-slate-700"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </m.span>
          </span>
          <m.div
            {...slide('right', 0.36)}
            className="h-full rounded-[18px] border border-[#E2DEFC] bg-[#F6F5FF] p-4 shadow-[0_14px_30px_-20px_rgba(79,70,229,0.4)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#C8C5FF] hover:shadow-[0_22px_40px_-20px_rgba(79,70,229,0.6)] sm:p-5 dark:border-indigo-500/25 dark:bg-indigo-500/10"
          >
            <h3 className="text-[15px] font-bold text-[#5048E5] dark:text-[#ACA8F8]">With Pappa.ai</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#394050] dark:text-slate-300">{solution}</p>
          </m.div>
        </div>
      </div>
    </article>
  );
}

export default function FeatureMoments() {
  return (
    <section aria-label="School moments made easier with Pappa.ai" className="overflow-x-clip bg-white pb-6 font-sans sm:pb-8 lg:pb-10 dark:bg-[#0B0F19]">
      <Container>
        <div className="mx-auto max-w-[1340px]">
          {MOMENTS.map((mo, i) => (
            <Moment key={mo.id} m={mo} last={i === MOMENTS.length - 1} />
          ))}

        </div>
      </Container>
    </section>
  );
}
