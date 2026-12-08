import React from 'react';
import { m, useReducedMotion } from 'framer-motion';
import Container from '../../../components/common/Container';

/**
 * About hero: a full-width banner on the theme gradient (Primary 50 -> 100 -> 200 -> 300 from
 * the color system), with a centered title and a short line about the product. Sits under the
 * transparent header.
 */
export default function AboutBannerHero() {
  const reduce = useReducedMotion();
  const rise = (d = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section
      aria-labelledby="about-title"
      className="pappa-hero-under-header relative w-full overflow-hidden rounded-b-[28px] bg-[linear-gradient(180deg,#FFFFFF_0%,#F2F1FF_38%,#E4E2FF_70%,#C8C5FF_100%)] pb-10 pt-[104px] font-sans sm:rounded-b-[36px] sm:pb-12 sm:pt-[112px] lg:pb-14 lg:pt-[124px] dark:bg-[linear-gradient(180deg,#0B0F19_0%,#14163A_100%)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(172,168,248,0.55),rgba(172,168,248,0))]" />
      <Container className="relative text-center">
        <m.h1
          {...rise()}
          id="about-title"
          className="mx-auto max-w-[900px] text-[32px] font-extrabold leading-[1.1] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[42px] lg:text-[50px] dark:text-white"
        >
          We Help Schools Run as <span className="text-[#5048E5] dark:text-[#ACA8F8]">One Connected Community</span>
        </m.h1>
        <m.p
          {...rise(0.12)}
          className="mx-auto mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#4D5461] [text-wrap:pretty] sm:text-[16.5px] dark:text-slate-300"
        >
          Pappa.ai is a school management platform that brings administrators, teachers, parents, students, staff and
          volunteers together, on the web and on mobile.
        </m.p>
      </Container>
    </section>
  );
}
