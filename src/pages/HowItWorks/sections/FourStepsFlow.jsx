import React, { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Check, Sparkles } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import StepScene from './StepScenes';

/**
 * How It Works - 4 Steps Interactive Section
 *
 * Two columns: the step's motion graphic on the left and a vertical timeline on the
 * right. Hovering a step (or tapping / focusing it) selects it: its circle
 * fills, earlier steps show as completed and the connector line fills up to it.
 *
 * Desktop (1024px+): scroll-driven. The picture stays fixed (sticky) on the left while the steps
 * scroll past on the right; the step nearest the middle of the screen becomes the active one and
 * the picture switches to it. Clicking a step scrolls to it.
 *
 * Phones and tablets: the steps move on by themselves every 7 seconds (01 -> 04, then back to 01)
 * while the section is on screen. Choosing a step restarts the 7 seconds; pointing at the step
 * list or moving through it with the keyboard pauses it. Reduced motion: no auto-advance.
 */
const AUTO_ADVANCE_MS = 7000;
const STEP_COUNT = 4;
const TRIGGER = 0.35; // fallback switch line (35% down the screen) if the pinned picture is not measurable

function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

export default function FourStepsFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const scrollMode = useMedia('(min-width: 1024px)');
  const stepRefs = useRef([]);
  const pinRef = useRef(null);

  // Scroll positions at which each step becomes active (desktop). The picture stays fixed on
  // screen and the steps scroll past it: each step switches when its title reaches the middle of
  // the fixed picture. If the picture would stop being pinned (or the page would end) before the
  // last title gets there, the switch points are squeezed into the scroll that is left, so every
  // step gets its turn while the picture is still fixed and fully on screen.
  const switchPoints = () => {
    const pin = pinRef.current;
    const pinTop = pin ? parseFloat(getComputedStyle(pin).top) || 0 : 0;
    const line = pin ? pinTop + pin.offsetHeight / 2 : window.innerHeight * TRIGGER;
    const at = stepRefs.current.map((el) => el.querySelector('button').getBoundingClientRect().top + window.scrollY - line);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    let end = maxScroll;
    if (pin) {
      const gridBottom = pin.parentElement.getBoundingClientRect().bottom + window.scrollY;
      end = Math.min(end, gridBottom - pinTop - pin.offsetHeight);
    }
    const span = at[at.length - 1] - at[0];
    const room = end - 8 - at[0];
    const k = span > 0 && room < span ? Math.max(room, 0) / span : 1;
    return at.map((y) => at[0] + (y - at[0]) * k);
  };

  // Desktop: the active step is the last one whose title has scrolled past its switch point
  // (see switchPoints); step 1 until then.
  useEffect(() => {
    if (!scrollMode) return undefined;
    let raf = 0;
    // The picture may never be taller than the space it gets at the very bottom of the page
    // (between the header and whatever follows the section, e.g. the footer), so it is not cut
    // off under the header when the page is scrolled all the way down.
    const fitPicture = () => {
      const pin = pinRef.current;
      if (!pin) return;
      const pinTop = parseFloat(getComputedStyle(pin).top) || 0;
      const gridBottom = pin.parentElement.getBoundingClientRect().bottom + window.scrollY;
      const below = document.documentElement.scrollHeight - gridBottom;
      const max = Math.max(240, Math.floor(window.innerHeight - pinTop - below - 8));
      if (pin.style.getPropertyValue('--pic-max-h') !== `${max}px`) pin.style.setProperty('--pic-max-h', `${max}px`);
    };
    const update = () => {
      raf = 0;
      fitPicture();
      let next = 0;
      switchPoints().forEach((y, i) => {
        if (window.scrollY >= y) next = i;
      });
      setActiveStep(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollMode]);

  const chooseStep = (index) => {
    if (scrollMode) {
      const top = switchPoints()[index];
      if (top !== undefined) window.scrollTo({ top: top + 2, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
    setActiveStep(index);
  };

  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (scrollMode || shouldReduceMotion || paused || !inView) return undefined;
    const t = setTimeout(() => setActiveStep((prev) => (prev + 1) % STEP_COUNT), AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [activeStep, paused, inView, shouldReduceMotion, scrollMode]);

  const steps = [
    {
      number: '01',
      title: 'Set Up Your Institution',
      description:
        'Set up your institution, academic year, branches, classes and other essential details.',
      image: '/images/features/how-it-works-setup.webp',
      alt: 'Laptop showing the Institution Setup screen with institution name, type and location',
    },
    {
      number: '02',
      title: 'Connect Everyone',
      description:
        'Bring teachers, students, parents and administrators together through one connected platform.',
      image: '/images/features/how-it-works-connect.webp',
      alt: 'A student connected with a teacher, parent, admin and staff member',
    },
    {
      number: '03',
      title: 'Manage Daily Operations',
      description:
        'Simplify everyday school operations with connected academic and administrative tools.',
      image: '/images/features/how-it-works-operations.webp',
      alt: 'Laptop dashboard with attendance, tasks, announcements and approvals, surrounded by daily operations',
    },
    {
      number: '04',
      title: 'Stay Updated Anywhere',
      description:
        'Access important school updates, activities and information anytime, anywhere.',
      image: '/images/features/how-it-works-anywhere.webp',
      alt: 'The same school dashboard on a laptop, tablet and phone, labeled Access Anywhere',
    },
  ];


  return (
    <section
      ref={sectionRef}
      id="how-it-works-steps"
      aria-labelledby="how-it-works-heading"
      className="pappa-hero-after-spacer relative w-full bg-white dark:bg-[#0B0F19] font-sans pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-0 overflow-x-clip select-none transition-colors duration-200"
    >
      <Container>
        {/* =========================================================================
            CENTERED SECTION HEADING (Compact height & padding)
            ========================================================================= */}
        <div className="max-w-2xl mx-auto text-center mb-6 sm:mb-8 lg:mb-10">
          {/* Small Badge: "How It Works" */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full pappa-tag pappa-tone-peach text-xs font-semibold mb-2.5">
            <Sparkles className="w-3.5 h-3.5 opacity-70" />
            <span>How It Works</span>
          </div>

          {/* Main Heading */}
          <h1
            id="how-it-works-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight"
          >
            Get started with Pappa.ai in{' '}
            <span className="text-[#4F46E5] dark:text-indigo-400 inline-block">4 simple steps.</span>
          </h1>
        </div>

        {/* =========================================================================
            TWO-COLUMN INTERACTIVE LAYOUT (50% Left Visual + 50% Right Timeline)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center lg:items-start">
          {/* ---------------------------------------------------------------------
              LEFT COLUMN: STEP PICTURE
              --------------------------------------------------------------------- */}
          <div ref={pinRef} className="lg:col-span-6 relative order-1 lg:sticky lg:top-24">
            <div className="relative w-full">
              {/* Soft ambient lavender glow behind the picture */}
              <div
                className="absolute -top-8 -left-8 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#EDE9FE]/60 dark:bg-indigo-950/40 blur-3xl pointer-events-none -z-10"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-8 -right-8 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#E0E7FF]/50 dark:bg-purple-950/30 blur-3xl pointer-events-none -z-10"
                aria-hidden="true"
              />

              {/* Motion graphic for the selected step (see StepScenes). No frame or border,
                  soft drop shadow. The box keeps a fixed 3:2 ratio so the layout doesn't jump
                  between steps; switching steps crossfades between scenes. */}
              <div className="relative mx-auto flex w-full lg:w-[min(100%,calc((100vh-136px)*1.5),calc(var(--pic-max-h,9999px)*1.5))] aspect-[3/2] items-center justify-center">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeStep}
                    className="h-full w-full"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    <StepScene step={activeStep} />
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------------------
              RIGHT COLUMN: STEP TIMELINE
              Each row draws its own connector from the bottom of its circle to the
              next circle, so the line always runs exactly through the circle centers.
              Hovering a step fills its circle; earlier steps show as completed.
              --------------------------------------------------------------------- */}
          {/* Desktop: the steps are spread out to fill the height beside the fixed picture. A little room
              under the last step (beside the picture's lower half) keeps the picture fixed until step 4
              lines up with its middle, so it is never cut off under the header while step 4 is read. */}
          <div className="lg:col-span-6 order-2 lg:pb-[calc(max(0px,min(50vh-68px,210px)-80px)+56px)]">
            <ol
              className="relative"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
              onPointerLeave={() => setPaused(false)}
              onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
            >
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isDone = index < activeStep;
                const isLast = index === steps.length - 1;

                return (
                  <li
                    key={step.number}
                    ref={(el) => (stepRefs.current[index] = el)}
                    data-step={index}
                    className={`relative ${isLast ? '' : 'pb-7 sm:pb-8 lg:min-h-[max(28vh,210px)]'} lg:pb-0 lg:pt-[2vh]`}
                  >
                    {/* Connector to the next step (centered under the 40px circle) */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[19px] top-11 bottom-1 lg:top-[calc(2vh+44px)] lg:bottom-[calc(4px-2vh)] w-0.5 overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-slate-800"
                      >
                        <span
                          className={`block w-full origin-top bg-[#4F46E5] dark:bg-indigo-500 transition-transform duration-500 ease-out ${
                            isDone ? 'scale-y-100' : 'scale-y-0'
                          }`}
                          style={{ height: '100%' }}
                        />
                      </span>
                    )}

                    <button
                      type="button"
                      // Desktop follows the scroll (click scrolls to the step); on smaller
                      // screens hover, tap and keyboard focus select the step.
                      onMouseEnter={() => !scrollMode && setActiveStep(index)}
                      onFocus={() => !scrollMode && setActiveStep(index)}
                      onClick={() => chooseStep(index)}
                      aria-current={isActive ? 'step' : undefined}
                      className="group flex w-full items-start gap-4 sm:gap-5 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0B0F19]"
                    >
                      {/* Step circle */}
                      <span
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors duration-300 ${
                          isActive
                            ? 'border-[#4F46E5] bg-[#4F46E5] text-white ring-4 ring-[#EEF2FF] dark:border-indigo-500 dark:bg-indigo-500 dark:ring-indigo-500/20'
                            : isDone
                              ? 'border-[#4F46E5] bg-[#4F46E5] text-white dark:border-indigo-500 dark:bg-indigo-500'
                              : 'border-[#CBD5E1] bg-white text-[#64748B] group-hover:border-[#4F46E5] group-hover:text-[#4F46E5] dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-400 dark:group-hover:border-indigo-400 dark:group-hover:text-indigo-300'
                        }`}
                      >
                        {isDone ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : step.number}
                      </span>

                      {/* Title + description (title's first line is centered on the circle) */}
                      <span className="min-w-0 flex-1 pt-2">
                        <span
                          className={`block text-base sm:text-lg font-bold leading-6 transition-colors duration-200 ${
                            isActive || isDone
                              ? 'text-[#0F172A] dark:text-white'
                              : 'text-[#475569] dark:text-slate-300 group-hover:text-[#0F172A] dark:group-hover:text-white'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="mt-1.5 block text-sm sm:text-[15px] leading-relaxed text-[#64748B] dark:text-slate-400 [text-wrap:pretty]">
                          {step.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
