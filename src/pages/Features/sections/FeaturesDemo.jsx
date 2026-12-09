import React from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight } from '../../../components/common/icons';
import Container from '../../../components/common/Container';

/**
 * Features page: "See Pappa.ai in Action" book-a-demo banner.
 * Left: heading, a short description and Book a Demo. Right: a smiling
 * person pointing toward the button, on a soft lavender blob, standing on the bottom edge of the banner.
 * Reduced motion: everything is shown still.
 */

const EASE = [0.22, 1, 0.36, 1];

// A smiling person pointing toward the Book a Demo button, on a soft lavender blob (cut out from
// content/feature-photos/book-a-demo-mockup.png). She lifts slightly when the banner is hovered.
function Presenter() {
  return (
    <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[250px] lg:max-w-[260px]" aria-hidden="true">
      <svg viewBox="0 0 400 420" className="absolute -left-[6%] bottom-0 w-[112%]" preserveAspectRatio="none">
        <defs>
          <linearGradient id="demo-blob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ECEAFF" />
            <stop offset="100%" stopColor="#DCD8FF" />
          </linearGradient>
        </defs>
        <path
          d="M120 28 C190 -6 300 6 352 62 C404 118 398 214 384 292 C372 362 330 420 236 420 L58 420 C22 404 6 352 18 300 C30 246 70 214 72 160 C74 100 58 58 120 28 Z"
          fill="url(#demo-blob)"
        />
      </svg>
      <img
        src="/images/features/demo-person-480w.webp"
        srcSet="/images/features/demo-person-480w.webp 480w, /images/features/demo-person-640w.webp 640w"
        sizes="260px"
        width={531}
        height={614}
        alt=""
        loading="lazy"
        draggable="false"
        className="relative block w-full select-none transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
        style={{ height: 'auto' }}
      />
    </div>
  );
}

export default function FeaturesDemo() {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7, delay, ease: EASE } };

  return (
    <section
      id="book-a-demo"
      aria-labelledby="features-demo-heading"
      className="relative w-full bg-white px-3 pb-8 pt-2 font-sans sm:px-5 sm:pb-10 lg:px-8 lg:pb-10 dark:bg-[#0B0F19]"
    >
      <div className="group relative mx-auto max-w-[1280px] overflow-hidden rounded-[24px] bg-[linear-gradient(110deg,#F8F7FF_0%,#F3F1FF_55%,#EEEBFF_100%)] pt-7 ring-1 ring-[#E4E2FF] shadow-[0_24px_50px_-36px_rgba(60,54,173,0.45)] transition-shadow duration-500 hover:shadow-[0_34px_64px_-36px_rgba(60,54,173,0.55)] sm:rounded-[28px] sm:pt-8 lg:pt-5 dark:bg-[linear-gradient(110deg,#111427_0%,#16183A_100%)] dark:ring-slate-800">
        {/* soft wave shapes, like the reference banner */}
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-[34rem] rounded-[50%] bg-[#ECEAFF] opacity-70 dark:opacity-10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-[-6rem] h-64 w-64 rounded-full bg-[#E4E2FF] opacity-60 dark:opacity-10" />

        <Container>
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-8">
            <m.div className="relative z-10" {...reveal()}>
              <h2
                id="features-demo-heading"
                className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[36px] lg:text-[42px] dark:text-white"
              >
                See <span className="text-[#5048E5] dark:text-[#ACA8F8]">Pappa.ai</span> in Action
              </h2>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#394050] sm:text-[16.5px] dark:text-slate-200">
                Explore the full experience and find the right fit for your school.
              </p>
              <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-[#62677A] sm:text-[15px] dark:text-slate-400">
                In a short, guided session, our team walks you through attendance, class schedules, fees, family updates and safe
                pickups, set up around the way your school works, and answers your questions as you go.
              </p>

              <Link
                to="/contact?subject=demo"
                className="group/btn mt-5 mb-7 inline-flex lg:mb-0 min-h-[44px] items-center gap-2.5 rounded-full pappa-cta px-6 text-[14.5px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(80,72,229,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4840CF] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#5048E5]/30 sm:min-h-[46px] sm:text-[15px]"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Link>

            </m.div>

            {/* Right: the presenter stands on the bottom edge of the banner */}
            <m.div {...reveal(0.12)} className="self-end">
              <Presenter />
            </m.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
