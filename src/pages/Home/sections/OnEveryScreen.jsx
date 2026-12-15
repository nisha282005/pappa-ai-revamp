import React, { useRef } from 'react';
import { m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Laptop } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import { LOGIN_URL, APP_STORE_URL, PLAY_STORE_URL } from '../../../utils/constants';
import { useMediaQuery } from '../../../hooks/useMediaQuery';

/**
 * Home, section 04: "Your institution, wherever you are." (Access Anywhere)
 *
 * A full-width rounded panel (same width as the section above) on a two-color gradient (light blue to lavender). Text
 * and platform actions on the left; the Pappa.ai laptop + phone image on the right drifts with
 * scroll. On hover the panel grows slightly and the devices zoom in. Motion is reduced on phones
 * and removed for prefers-reduced-motion.
 */
export default function OnEveryScreen() {
  const reduceMotion = useReducedMotion();
  const isPhone = useMediaQuery('(max-width: 767.98px)');
  const animate = !reduceMotion && !isPhone;

  const panelRef = useRef(null);
  // The scroll drift is only tracked while the panel is near the screen: framer-motion's scroll
  // tracker measures the page on every frame, which is wasted work (and layout) elsewhere.
  const near = useInView(panelRef, { margin: '400px 0px' });

  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section
      id="access-anywhere"
      aria-labelledby="access-anywhere-heading"
      className="relative w-full bg-white px-3 pb-5 pt-5 font-sans transition-colors duration-200 sm:px-5 sm:pb-6 sm:pt-6 lg:px-8 lg:pb-8 lg:pt-8 dark:bg-[#0B0F19]"
    >
      <div
        ref={panelRef}
        className="group relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#E8F3FF_0%,#EEEBFF_100%)] py-8 ring-1 ring-[#E4E2F5] transition-[scale,box-shadow] duration-500 ease-out hover:scale-[1.01] hover:shadow-[0_30px_60px_-36px_rgba(79,70,229,0.45)] motion-reduce:hover:scale-100 sm:rounded-[36px] sm:py-10 lg:py-12 dark:bg-[linear-gradient(120deg,#0C1A2E_0%,#14163A_100%)] dark:ring-slate-800"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(167,150,255,0.35),rgba(167,150,255,0))]" />
      <Container className="lg:!px-12 xl:!px-14">
          <div className="relative mx-auto grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
            {/* Text */}
            <m.div className="relative z-10 max-w-xl" {...reveal()}>
              <p className={`mb-3 inline-flex rounded-full px-4 py-1.5 text-[12.5px] font-bold shadow-sm ${TONES.teal.chip}`}>
                Access Anywhere
              </p>
              <h2 id="access-anywhere-heading" className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#171936] [text-wrap:balance] dark:text-white sm:text-[36px] lg:text-[40px]">
                Your institution,{' '}
                <span className="text-[#4F46E5] dark:text-indigo-400">wherever you are.</span>
              </h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#62677A] [text-wrap:pretty] dark:text-slate-300 sm:text-[17px]">
                Access Pappa.ai seamlessly across web and mobile. Manage your school from your desktop or stay connected on the go with our mobile app.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={LOGIN_URL}
                  aria-label="Log in to Pappa.ai Web Dashboard"
                  className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full pappa-cta px-6 py-3 text-[15px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(79,70,229,0.8)] transition-all hover:scale-[1.02] hover:bg-[#4338CA] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4F46E5]/30 active:scale-[0.98]"
                >
                  <Laptop className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
                  Log In to Web
                </a>
                <span className="hidden h-7 w-px bg-slate-300 dark:bg-slate-700 sm:block" aria-hidden="true" />
                <div className="flex shrink-0 items-center gap-3">
                  <a href={PLAY_STORE_URL} aria-label="Get Pappa.ai on Google Play" className="inline-block rounded-[7px] transition-transform hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                    <img src="/app-store/google-play-badge.svg" alt="Get it on Google Play" width={135} height={40} className="block h-11 w-auto select-none" />
                  </a>
                  <a href={APP_STORE_URL} aria-label="Download Pappa.ai on the App Store" className="inline-block rounded-[7px] transition-transform hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                    <img src="/app-store/app-store-badge.svg" alt="Download on the App Store" width={120} height={40} className="block h-11 w-auto select-none" />
                  </a>
                </div>
              </div>
            </m.div>

            {/* Devices */}
            <m.div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center" {...reveal(0.1)}>
              <DeviceDrift active={animate && near} targetRef={panelRef}>
                <img
                  src="/images/on-every-screen/pappa-devices-black.webp"
                  width={1376}
                  height={768}
                  alt="Pappa.ai on laptop and smartphone"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none block w-full select-none object-contain drop-shadow-[0_30px_50px_rgba(79,70,229,0.22)] transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                  style={{ height: 'auto' }}
                />
              </DeviceDrift>
            </m.div>
          </div>
      </Container>
      </div>
    </section>
  );
}

/** Wraps the devices image; when active it drifts with scroll (35px down to 35px up across the panel). */
function DeviceDrift({ active, targetRef, children }) {
  if (!active) return <div className="relative w-full">{children}</div>;
  return <ScrollDrift targetRef={targetRef}>{children}</ScrollDrift>;
}

function ScrollDrift({ targetRef, children }) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  return <m.div className="relative w-full" style={{ y }}>{children}</m.div>;
}
