import React, { useEffect, useRef, useState } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Home hero: the school-gate film (3D render, 10s, Gemini mark removed in the encode).
 *
 *   0s     The closed gate; the camera slowly pushes in.
 *   ~3s    The gate opens and the school community walks toward the viewer.
 *   7.4s   They reach the front: a light blur and tint settle over the film, and
 *          "One Connected Platform" with Get Started appears on top.
 *   10s    The film holds on its last frame (no loop).
 *
 * The film plays once, the copy appears, and it then holds on its last frame. It plays again from
 * the start every time the Home page is opened (including coming back to it or reloading), and when
 * the visitor scrolls the hero out of view and back again (it pauses while out of view).
 *
 * Desktop pointers get a gentle 3D tilt/parallax on the film. Phones (under 768px) get a 9:16
 * cut of the film (school-gate-916.mp4, center crop at 720x1280), filling the screen.
 * Reduced motion (or blocked autoplay): the final frame with the copy, no playback.
 * Earlier versions kept: HeroClassic.jsx, Hero3D.jsx; the image-layer gate story is in git history.
 */

const SRC = '/videos/hero/';
const REVEAL_AT = 7.4; // seconds into the film
const EASE = [0.22, 1, 0.36, 1];

function scrollToNext() {
  const el = document.getElementById('school-day');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
}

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

export default function Hero() {
  const reduce = !!useReducedMotion();
  const narrow = useMedia('(max-width: 767px)');
  const finePointer = useMedia('(hover: hover) and (pointer: fine)');
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [run, setRun] = useState(0); // bumps to replay the film when the hero comes back into view
  const awayRef = useRef(false);
  // Reduced motion: show the last frame and the copy at once, without playing the film.
  const [skipIntro] = useState(() => reduce);
  const [revealed, setRevealed] = useState(skipIntro);
  const [still, setStill] = useState(skipIntro); // show the last frame instead of the film

  // Pointer parallax: the film tilts a little toward the cursor (desktop only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-2.2, 2.2]);
  const rotateX = useTransform(sy, [-1, 1], [1.6, -1.6]);
  const shiftX = useTransform(sx, [-1, 1], ['-1%', '1%']);
  const shiftY = useTransform(sy, [-1, 1], ['-0.8%', '0.8%']);
  const tilt = finePointer && !reduce && !narrow;

  const onPointerMove = (e) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  // Start the film; if autoplay is refused, fall back to the final frame with the copy.
  useEffect(() => {
    if (reduce || skipIntro) {
      setStill(true);
      setRevealed(true);
      return undefined;
    }
    const v = videoRef.current;
    if (!v) return undefined;
    let cancelled = false;
    const p = v.play();
    if (p && p.catch) {
      p.catch(() => {
        if (!cancelled) {
          setStill(true);
          setRevealed(true);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [reduce, skipIntro, narrow, run]);

  // Replay on return: once the hero has mostly left the screen it counts as "away" (a film still
  // running is paused); when at least half of it is back in view, the film and copy start over.
  useEffect(() => {
    if (reduce || skipIntro) return undefined;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.15) {
          if (!awayRef.current) {
            awayRef.current = true;
            videoRef.current?.pause();
          }
        } else if (entry.intersectionRatio >= 0.5 && awayRef.current) {
          awayRef.current = false;
          setRevealed(false);
          setRun((n) => n + 1);
        }
      },
      { threshold: [0, 0.15, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, skipIntro]);

  const onTimeUpdate = (e) => {
    if (!revealed && e.currentTarget.currentTime >= REVEAL_AT) setRevealed(true);
  };

  const up = (delay, extra = {}) =>
    reduce || skipIntro
      ? {}
      : {
          initial: { opacity: 0, y: 18, ...extra.from },
          animate: revealed ? { opacity: 1, y: 0, ...extra.to } : { opacity: 0, y: 18, ...extra.from },
          transition: { duration: 0.8, delay: revealed ? delay : 0, ease: EASE },
        };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-[#171936] font-sans"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        .pappa-hero-box { container-type: size; }
        .pappa-hero-h1 { font-size: clamp(40px, 6cqw, 88px); }
        .pappa-hero-eyebrow { font-size: clamp(12.5px, 1.05cqw, 15px); }
        .pappa-sheen {
          background-image: linear-gradient(100deg, #C8C5FF 0%, #FFFFFF 35%, #FFF3D6 47%, #FFFFFF 59%, #FFE5B0 100%);
          background-size: 260% 100%;
          background-position: 100% 0;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 4px 22px rgba(10, 8, 40, 0.5));
        }
        .pappa-sheen-run { animation: pappa-sheen 2.2s cubic-bezier(0.22, 1, 0.36, 1) 0.9s 1 both; }
        @keyframes pappa-sheen { from { background-position: 100% 0; } to { background-position: 0 0; } }
        .pappa-hero-sub { font-size: clamp(14px, 1.45cqw, 21px); }
      `}</style>

      <div
        className="pappa-hero-box relative w-full overflow-hidden h-[100svh] min-h-[560px] lg:min-h-[640px]"
        style={{ perspective: '1400px' }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {/* The film: slow camera push-in, plus a pointer tilt for depth */}
        <m.div
          className="absolute"
          style={{ inset: '-2%', ...(tilt ? { rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: 'preserve-3d' } : {}) }}
        >
          <m.div
            key={run}
            className="h-full w-full"
            initial={reduce ? false : { scale: 1, filter: skipIntro ? 'blur(1px)' : 'blur(0px)' }}
            animate={{ scale: reduce ? 1.02 : 1.05, filter: revealed ? 'blur(1px)' : 'blur(0px)' }}
            transition={{
              scale: { duration: reduce ? 0 : 10, ease: [0.25, 0, 0.25, 1] },
              filter: { duration: reduce || skipIntro ? 0 : 1.1, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: '50% 45%' }}
          >
            {still ? (
              <img
                src={`${SRC}${narrow ? 'school-gate-916-last.webp' : 'school-gate-last.webp'}`}
                alt=""
                draggable="false"
                fetchPriority="high"
                className={`h-full w-full select-none object-cover ${narrow ? 'object-center' : 'object-[50%_60%]'}`}
                style={{ width: '100%', height: '100%' }}
              />
            ) : (
              <video
                key={narrow ? 'sm' : 'lg'}
                ref={videoRef}
                className={`h-full w-full object-cover ${narrow ? 'object-center' : 'object-[50%_60%]'}`}
                style={{ width: '100%', height: '100%' }}
                src={`${SRC}${narrow ? 'school-gate-916.mp4' : 'school-gate-1080.mp4'}`}
                poster={`${SRC}${narrow ? 'school-gate-916-first.webp' : 'school-gate-first.webp'}`}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                onTimeUpdate={onTimeUpdate}
                onEnded={() => setRevealed(true)}
              />
            )}
          </m.div>
        </m.div>

        {/* Cinematic grade: soft vignette, a subtle lavender glow behind the school, warm light top right */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_58%,rgba(0,0,0,0)_58%,rgba(23,25,54,0.42)_100%)]" />
          <div className="absolute left-1/2 top-[18%] h-[55%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(199,194,255,0.32),rgba(199,194,255,0))] mix-blend-soft-light" />
          <div className="absolute -right-[8%] -top-[18%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(255,228,190,0.35),rgba(255,228,190,0))] mix-blend-screen" />
        </div>

        {/* Background-video look: a tint settles in once everyone has arrived (the film itself gets a
            very light blur above; no backdrop-filter, which mirrors the scene inside the 3D tilt) */}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgba(23,25,54,0.22)_0%,rgba(23,25,54,0.32)_50%,rgba(23,25,54,0.46)_100%)]"
          initial={reduce || skipIntro ? false : { opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{ duration: reduce || skipIntro ? 0 : 1.1, ease: 'easeInOut' }}
        />

        {/* Copy over the film: "Our Product" pill, heading, roles line, Get Started. It appears once everyone
            has arrived; reduced motion shows everything in place. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 pt-[var(--header-height)]">
          <div className="flex max-w-[min(94cqw,960px)] flex-col items-center text-center">
            <m.p
              {...up(0)}
              className="pappa-hero-eyebrow relative inline-flex items-center rounded-full bg-white px-4 py-1.5 font-bold text-[#5048E5] shadow-[0_10px_26px_-8px_rgba(80,72,229,0.75)] ring-1 ring-[#C8C5FF] sm:px-5 sm:py-2"
            >
              Our Product
            </m.p>

            <h1
              id="hero-heading"
              className="pappa-hero-h1 relative sm:whitespace-nowrap mt-[clamp(10px,2cqh,20px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
            >
              {[
                { word: 'One', d: 0.1 },
                { word: 'Connected', d: 0.22 },
              ].map(({ word, d }) => (
                <span key={word} className={`inline-block ${word === 'One' ? 'mr-[0.24em]' : ''}`}>
                  <m.span
                    className="inline-block drop-shadow-[0_6px_24px_rgba(10,8,40,0.6)]"
                    initial={reduce || skipIntro ? false : { y: '0.45em', opacity: 0 }}
                    animate={revealed ? { y: '0em', opacity: 1 } : { y: '0.45em', opacity: 0 }}
                    transition={{ duration: reduce || skipIntro ? 0 : 0.8, delay: revealed ? d : 0, ease: EASE }}
                  >
                    {word}
                  </m.span>
                </span>
              ))}
              <br />
              <span className="inline-block">
                <m.span
                  className="inline-block drop-shadow-[0_6px_24px_rgba(10,8,40,0.6)]"
                  initial={reduce || skipIntro ? false : { y: '0.45em', opacity: 0 }}
                  animate={revealed ? { y: '0em', opacity: 1 } : { y: '0.45em', opacity: 0 }}
                  transition={{ duration: reduce || skipIntro ? 0 : 0.8, delay: revealed ? 0.36 : 0, ease: EASE }}
                >
                  Platform
                </m.span>
              </span>
            </h1>

            <m.p
              {...up(0.48)}
              className="pappa-hero-sub relative mt-[clamp(10px,2cqh,18px)] max-w-[30em] font-medium leading-snug text-white/90 [text-shadow:0_2px_14px_rgba(10,8,40,0.75)]"
            >
              Students, Teachers, Parents and Administrators,<br className="hidden sm:inline" /> Together in One Place.
            </m.p>

            <m.div {...up(0.6)} className={`relative mt-[clamp(16px,3cqh,28px)] ${revealed ? 'pointer-events-auto' : ''}`}>
              <button
                type="button"
                onClick={scrollToNext}
                tabIndex={revealed ? 0 : -1}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#5048E5] px-7 text-[15px] font-bold text-white shadow-[0_14px_30px_-10px_rgba(80,72,229,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3C36AD] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8C5FF] sm:min-h-[50px] sm:px-8 sm:text-[16px]"
              >
                Get Started
                <ArrowRight className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </m.div>
          </div>
        </div>

      </div>
    </section>
  );
}
