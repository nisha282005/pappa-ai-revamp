import React, { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ChevronRight } from '../../../components/common/icons';

/**
 * Home hero: the school-entrance film (3D render, sped up 1.1x to 9.1s, 26.4fps so no frame is
 * dropped). Files in public/videos/hero:
 *   hero-gate-1080.webm (VP9, 1920x1080) with hero-gate-1080.mp4 (H.264) as the fallback;
 *   hero-gate3-916.webm / .mp4 (1080x1920, its own vertical render of the same scene) for phones and portrait tablets.
 * Loading: the poster (first frame) paints first; the film itself is only fetched once the page
 * has finished loading (or after 3s at most), so it never competes with the page's own code.
 *
 *   0s     The closed gate.
 *   ~1.5s  The gate opens and the school community walks toward the viewer.
 *   6.7s   They reach the front: a light blur and tint settle over the film, and
 *          "One Connected Platform" with Get Started appears on top.
 *   9.1s   The film holds on its last frame (no loop).
 *
 * The film plays once per browser session, the copy appears, and it then holds on its last frame.
 * Once the film has reached the heading (6.7s), a reload or coming back from another page shows the last frame with
 * the copy straight away (no film). A new tab or a new visit plays it again.
 *
 * The film never moves with the pointer (no tilt or parallax). Phones (under 768px) and portrait tablets get their own
 * vertical film (hero-gate3-916), filling the screen. The film is shown sharp: no blur or zoom on top of it.
 * Earlier films are backed up outside the repo.
 * Reduced motion (or blocked autoplay): the final frame with the copy, no playback.
 * Earlier versions kept: HeroClassic.jsx, Hero3D.jsx; the image-layer gate story is in git history.
 */

const SRC = '/videos/hero/';
const REVEAL_AT = 6.7; // seconds into the film
const EASE = [0.22, 1, 0.36, 1];

function scrollToNext() {
  const el = document.getElementById('school-day');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
}

// The film plays once per browser session (tab). sessionStorage survives reloads and in-site
// navigation and is cleared when the tab is closed, so a new visit plays it again.
const PLAYED_KEY = 'pappa-hero-gate-played';
function hasPlayedThisSession() {
  try {
    return window.sessionStorage.getItem(PLAYED_KEY) === '1';
  } catch {
    return false;
  }
}
function markPlayedThisSession() {
  try {
    window.sessionStorage.setItem(PLAYED_KEY, '1');
  } catch {
    /* storage blocked: the film simply plays again next time */
  }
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
  // Phones, and tablets held upright, get the vertical film.
  const narrow = useMedia('(max-width: 767px), (orientation: portrait) and (max-width: 1199px)');
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  // Reduced motion, or the film already started once in this browser session (reload, coming
  // back from another page): show the last frame and the copy at once, without playing the film.
  const [skipIntro] = useState(() => reduce || hasPlayedThisSession());
  const [revealed, setRevealed] = useState(skipIntro);
  const [still, setStill] = useState(skipIntro); // show the last frame instead of the film
  // Set once the film has played: it then never starts again until the page is opened anew.
  const playedRef = useRef(skipIntro);

  // Start the film; if autoplay is refused, fall back to the final frame with the copy.
  useEffect(() => {
    // Reduced motion, or the film already played (e.g. the screen was resized or rotated
    // afterwards): hold the last frame instead of playing again.
    if (reduce || skipIntro || playedRef.current) {
      setStill(true);
      setRevealed(true);
      return undefined;
    }
    const v = videoRef.current;
    if (!v) return undefined;
    let cancelled = false;
    let timer = 0;
    const start = () => {
      if (cancelled) return;
      window.removeEventListener('load', start);
      clearTimeout(timer);
      const p = v.play();
      if (p && p.catch) {
        p.catch(() => {
          if (!cancelled) {
            setStill(true);
            setRevealed(true);
          }
        });
      }
    };
    // Wait for the page to finish loading (the poster is on screen meanwhile), at most 3s.
    if (document.readyState === 'complete') start();
    else {
      window.addEventListener('load', start);
      timer = setTimeout(start, 3000);
    }
    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      clearTimeout(timer);
    };
  }, [reduce, skipIntro, narrow]);

  const onTimeUpdate = (e) => {
    if (e.currentTarget.currentTime >= REVEAL_AT) {
      playedRef.current = true;
      markPlayedThisSession(); // the copy is showing: count the film as seen
      if (!revealed) setRevealed(true);
    }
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
      >
        {/* The film (its own camera push-in). It stays still under the pointer: no tilt or parallax. */}
        <div className="absolute inset-0">
          <div className="h-full w-full">
            {still ? (
              <img
                src={`${SRC}${narrow ? 'hero-gate3-916-last.webp' : 'hero-gate-1080-last.webp'}`}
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
                poster={`${SRC}${narrow ? 'hero-gate3-916-first.webp' : 'hero-gate-1080-first.webp'}`}
                muted
                playsInline
                preload="none"
                aria-hidden="true"
                onTimeUpdate={onTimeUpdate}
                onEnded={() => {
                  playedRef.current = true;
                  markPlayedThisSession();
                  setRevealed(true);
                }}
              >
                <source src={`${SRC}${narrow ? 'hero-gate3-916.webm' : 'hero-gate-1080.webm'}`} type="video/webm; codecs=vp9" />
                <source src={`${SRC}${narrow ? 'hero-gate3-916.mp4' : 'hero-gate-1080.mp4'}`} type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Cinematic grade: soft vignette, a subtle lavender glow behind the school, warm light top right */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_58%,rgba(0,0,0,0)_58%,rgba(23,25,54,0.42)_100%)]" />
          <div className="absolute left-1/2 top-[18%] h-[55%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(199,194,255,0.32),rgba(199,194,255,0))] mix-blend-soft-light" />
          <div className="absolute -right-[8%] -top-[18%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(255,228,190,0.35),rgba(255,228,190,0))] mix-blend-screen" />
        </div>

        {/* Background-video look: a tint settles in once everyone has arrived (kept light so the film
            stays clear) */}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgba(23,25,54,0.14)_0%,rgba(23,25,54,0.24)_50%,rgba(23,25,54,0.38)_100%)]"
          initial={reduce || skipIntro ? false : { opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{ duration: reduce || skipIntro ? 0 : 1.1, ease: 'easeInOut' }}
        />

        {/* Copy over the film: heading, roles line, Get Started. It appears once everyone
            has arrived; reduced motion shows everything in place. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 pt-[var(--header-height)]">
          <div className="flex max-w-[min(94cqw,960px)] flex-col items-center text-center">

            <h1
              id="hero-heading"
              className="pappa-hero-h1 relative sm:whitespace-nowrap font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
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
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full pappa-cta px-7 text-[15px] font-bold text-white shadow-[0_14px_30px_-10px_rgba(80,72,229,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3C36AD] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8C5FF] sm:min-h-[50px] sm:px-8 sm:text-[16px]"
              >
                Get Started
                <ChevronRight className="h-[18px] w-[18px] pappa-cta-icon" aria-hidden="true" />
              </button>
            </m.div>
          </div>
        </div>

      </div>
    </section>
  );
}
