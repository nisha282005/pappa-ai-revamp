import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarDays, Check, GraduationCap, Pause, Play, RotateCcw, ScanFace, ShieldCheck, Users } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';

/**
 * Home, section 03: "A connected school day, from arrival to pickup."
 *
 * Left: a player-style frame that plays through the day (three photos, one per step). A status card
 * pops onto the picture for each step, and there is a working play / pause button, a clickable
 * progress bar and a running clock.
 * Right: three step cards in the brand purple (icon tile with a badge, divider, title and sentence) joined
 * by a dotted route line. The current step gets a stronger outline; click a card to jump to it.
 * Starts from the beginning every time the section scrolls into view, plays once, then stops and
 * shows a small replay button in the corner. With reduced motion it does not start on its own.
 */

// The film plays at 0.75x speed. Progress is tracked on a fixed 0..TOTAL scale (one third per
// step); the clock shows the real playing time, worked out from the file's length.
const PLAYBACK_RATE = 0.75;
const STEP_MS = 5000;
const STEPS = [
  {
    id: 'checkin', tone: 'blue', num: '01', title: 'Safe Check-In', Icon: ScanFace, Badge: Check,
    text: 'Record student arrivals and start the school day safely.',
    photo: '/images/hero/characters/school-backdrop', pos: '55% 50%',
    alt: 'A school building at the start of the day',
    status: { title: 'Check-In Successful', sub: 'Student check-in recorded.' },
  },
  {
    id: 'classroom', tone: 'orange', num: '02', title: 'Connected Classroom Activities', Icon: CalendarDays, Badge: GraduationCap,
    text: 'Keep courses, schedules, attendance and learning in sync.',
    photo: '/images/hero/hero-classroom-teacher-tablet', pos: '70% 40%',
    alt: 'A teacher and students in a classroom with a tablet',
    status: { title: 'Classroom Updated', sub: 'Schedules and activities in one place.' },
  },
  {
    id: 'pickup', tone: 'green', num: '03', title: 'Safe Student Pickup', Icon: Users, Badge: ShieldCheck,
    text: 'Ensure a smooth, verified handover to authorized parents and guardians.',
    photo: '/images/hero/hero-school-pickup-safety', pos: '55% 45%',
    alt: 'A parent greeting a child at the school gate at pickup time',
    status: { title: 'Pickup Verified', sub: 'Handover to an authorized guardian.' },
  },
];
/* One brand-purple style for every step, so the cards read as a single calm sequence. */
const THEME = {
  card: 'border-[#E4E2FF] shadow-[0_12px_26px_-16px_rgba(23,25,54,0.22)] dark:border-violet-500/25',
  cardOn: 'border-[#ACA8F8] shadow-[0_16px_32px_-16px_rgba(80,72,229,0.4)] dark:border-violet-400',
  tile: 'bg-[#F2F1FF] text-[#5048E5] dark:bg-violet-500/15 dark:text-violet-300',
  badge: 'bg-[#5048E5] text-white',
  dot: 'border-[#5048E5] bg-[#5048E5]',
  dotOff: 'border-[#C8C5FF]',
  ring: 'shadow-[0_0_0_5px_rgba(80,72,229,0.14)]',
};

const N = STEPS.length;
const TOTAL = STEP_MS * N;

const clock = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `0:${String(s).padStart(2, '0')}`;
};

export default function ConnectedPlatform() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  // Fetch the film only when the section is getting close (not with the first screen).
  const near = useInView(sectionRef, { once: true, margin: '800px 0px' });
  const [elapsed, setElapsed] = useState(0);
  const [realMs, setRealMs] = useState(TOTAL); // the film's playing time at PLAYBACK_RATE
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  const active = Math.min(Math.floor(elapsed / STEP_MS), N - 1);
  const running = playing && inView;
  // While the film plays, the timeline fades out; hovering the player or tabbing into it brings it back.
  const hideControls =
    playing && !ended ? 'opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100' : 'opacity-100';

  const videoRef = useRef(null);
  const snapRef = useRef(null);
  const [snapOn, setSnapOn] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (running) {
      v.playbackRate = PLAYBACK_RATE;
      v.play().catch(() => {});
    }
    else v.pause();
  }, [running]);

  // Each time the section comes into view, start the video again from the beginning.
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const v = videoRef.current;
    if (v) v.currentTime = 0;
    setElapsed(0);
    setEnded(false);
    setPlaying(true);
  }, [inView, reduceMotion]);

  // At the end, cross-fade back to the opening frame: freeze the last frame on a canvas, jump the
  // video back to the start underneath it, then fade the canvas away. No reload, so no flicker.
  const onEnded = () => {
    setPlaying(false);
    setEnded(true);
    setElapsed(0);
    const v = videoRef.current;
    const c = snapRef.current;
    if (!v) return;
    try {
      if (c && v.videoWidth) {
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        setSnapOn(true);
        v.addEventListener('seeked', () => requestAnimationFrame(() => setSnapOn(false)), { once: true });
      }
    } catch {
      setSnapOn(false);
    }
    v.currentTime = 0.1;
  };
  const replay = () => {
    const v = videoRef.current;
    if (v) v.currentTime = 0;
    setElapsed(0);
    setEnded(false);
    setPlaying(true);
  };

  const onTime = () => {
    const v = videoRef.current;
    if (v && v.duration) setElapsed(Math.min((v.currentTime / v.duration) * TOTAL, TOTAL - 1));
  };
  const seekTo = (ms) => {
    const v = videoRef.current;
    setElapsed(ms);
    setEnded(false);
    if (v && v.duration) v.currentTime = (ms / TOTAL) * v.duration;
  };

  const jumpToStep = (i) => seekTo(i * STEP_MS);
  const seek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const p = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 0.999);
    seekTo(Math.floor(p * TOTAL));
  };

  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } };

  const step = STEPS[active];

  return (
    <section
      id="connected-platform"
      ref={sectionRef}
      aria-labelledby="connected-platform-heading"
      className="relative w-full bg-[#F2F1FF] font-sans dark:bg-[#111530]"
    >
      <div className="relative mx-auto max-w-[1440px] overflow-hidden py-8 sm:py-10 lg:py-12">

      <Container className="relative">
        <m.div className="mx-auto max-w-3xl text-center lg:max-w-6xl" {...reveal()}>
          <p className={`mb-3 inline-flex rounded-full px-3.5 py-1 text-[12.5px] font-bold ${TONES.orange.chip}`}>From the First Bell to the Final Pickup</p>
          <h2 id="connected-platform-heading" className="text-[25px] font-extrabold leading-[1.12] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[34px] lg:whitespace-nowrap lg:text-[34px] xl:text-[40px] dark:text-white">
            A connected school day,{' '}
            <span className="text-[#5048E5] dark:text-[#ACA8F8]">from arrival to pickup.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-[#62677A] [text-wrap:pretty] sm:text-[15.5px] lg:max-w-none lg:whitespace-nowrap dark:text-slate-300">
            Manage student safety, classroom activities and daily operations in one platform.
          </p>
        </m.div>

        <div className="mx-auto mt-6 grid max-w-6xl items-stretch gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-9">
          {/* Player */}
          <m.div {...reveal(0.1)} className="pappa-glass relative rounded-[28px] p-2 sm:p-2.5">
            <div className="group/player relative aspect-[16/9] overflow-hidden rounded-[20px] bg-[#131927]">
              <video
                ref={videoRef}
                muted
                playsInline
                preload={near ? 'auto' : 'none'}
                poster="/videos/school-day-poster.webp"
                aria-label="A school morning check-in with Pappa.ai"
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  v.defaultPlaybackRate = PLAYBACK_RATE;
                  v.playbackRate = PLAYBACK_RATE;
                  if (v.duration) setRealMs(Math.round((v.duration / PLAYBACK_RATE) * 1000));
                }}
                onTimeUpdate={onTime}
                onEnded={onEnded}
                className="absolute inset-0 z-0 h-full w-full object-cover"
              >
                <source src="/videos/school-day.webm" type="video/webm; codecs=vp9" />
                <source src="/videos/school-day.mp4" type="video/mp4" />
              </video>
              <canvas
                ref={snapRef}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity ease-out ${snapOn ? 'opacity-100 duration-0' : 'opacity-0 duration-700'}`}
              />
              <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent transition-opacity duration-300 ${hideControls}`} />

              {/* Center play / pause (click the video too) */}
              <button
                type="button"
                onClick={() => (ended ? replay() : setPlaying((p) => !p))}
                aria-label={ended ? 'Replay video' : playing ? 'Pause video' : 'Play video'}
                className="group absolute inset-0 z-10 flex items-center justify-center focus:outline-none"
              >
                <span className={`flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#5048E5] shadow-xl transition-all duration-200 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-white/70 sm:h-20 sm:w-20 ${playing || ended ? 'opacity-0' : 'opacity-100'}`}>
                  {playing ? <Pause className="h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true" /> : <Play className="h-7 w-7 translate-x-0.5 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true" />}
                </span>
              </button>

              {/* Controls: hidden while the film plays; shown when paused or ended, and on hover or keyboard focus */}
              <div className={`absolute inset-x-2.5 bottom-2.5 z-20 flex items-center gap-3 rounded-full bg-[#0F1222]/45 px-3 py-1 [transform:translateZ(0)] backdrop-blur-sm transition-opacity duration-300 sm:inset-x-3 sm:bottom-3 ${hideControls}`}>
                <span className="shrink-0 text-[12.5px] font-semibold tabular-nums text-white">{clock((elapsed / TOTAL) * realMs)} / {clock(realMs)}</span>
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Day progress"
                  aria-valuemin={0}
                  aria-valuemax={N - 1}
                  aria-valuenow={active}
                  aria-valuetext={step.title}
                  onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); seek(e); }}
                  onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e); }}
                  onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)}
                  style={{ touchAction: 'none' }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') jumpToStep(Math.min(active + 1, N - 1));
                    if (e.key === 'ArrowLeft') jumpToStep(Math.max(active - 1, 0));
                  }}
                  className="relative h-5 flex-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/35" />
                  <span className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white" style={{ width: `${(elapsed / TOTAL) * 100}%` }} />
                  <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow" style={{ left: `${(elapsed / TOTAL) * 100}%` }} />
                </div>
                {ended && (
                  <button
                    type="button"
                    onClick={replay}
                    aria-label="Replay video"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#5048E5] shadow-md transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </m.div>

          {/* Right column: cards start level with the top of the video, the button ends level with its bottom; the spare height is split evenly between the gaps */}
          <div className="flex flex-col gap-5 lg:gap-0">
          {/* Color-coded step cards on a dotted route line */}
          <m.ol {...reveal(0.18)} className="relative lg:flex lg:grow-[2] lg:flex-col" aria-label="A school day with Pappa.ai">
            {STEPS.map((st, i) => {
              const on = i === active;
              const reached = i <= active;
              const last = i === N - 1;
              // Cards share the brand style; each step's icon has its own basic color.
              const t = { ...THEME, tile: TONES[st.tone].icon, badge: TONES[st.tone].solid };
              const { Icon, Badge } = st;
              return (
                <li key={st.id} className={`relative flex gap-3 sm:gap-4 ${last ? "" : "lg:grow"}`}>
                  {/* route: dot + dotted line down to the next stop */}
                  <div className="relative hidden w-6 shrink-0 flex-col items-center sm:flex">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-[calc(50%-0.75rem)] flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-300 ${reached ? t.dot : `${t.dotOff} bg-white dark:bg-[#111827]`} ${on ? t.ring : ''}`}
                    >
                      {reached && <span className="h-2.5 w-2.5 rounded-full border-2 border-white" />}
                    </span>
                    {!last && (
                      <span
                        aria-hidden="true"
                        className={`w-0 flex-1 border-l-2 border-dotted transition-colors duration-500 ${i < active ? 'border-[#8F89F2]' : 'border-[#C8C5FF] dark:border-slate-600'}`}
                      />
                    )}
                  </div>

                  <button
                    type="button"
                    aria-current={on ? 'step' : undefined}
                    onClick={() => jumpToStep(i)}
                    className={`group relative mb-2 grid w-full lg:mb-0 lg:self-start grid-cols-[auto_1px_1fr] items-center gap-3 overflow-hidden rounded-[16px] border-[1.5px] bg-white px-3 py-2.5 text-left transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#5048E5]/25 sm:gap-3.5 sm:px-3.5 dark:bg-[#161B26]/90 ${last ? 'mb-0' : ''} ${on ? t.cardOn : t.card}`}
                  >

                    <span className={`relative flex h-11 w-11 items-center justify-center rounded-[12px] shadow-[0_6px_14px_-10px_rgba(23,25,54,0.35)] ${t.tile}`}>
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2.1} aria-hidden="true" />
                      <span className={`absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full ring-2 ring-white dark:ring-[#161B26] ${t.badge}`}>
                        <Badge className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                    </span>
                    <span aria-hidden="true" className="relative h-8 self-center bg-[#E4E2EE] dark:bg-slate-700" />
                    <span className="relative min-w-0">
                      <span className="sr-only">Step {st.num}: </span>
                      <span className="block text-[14.5px] font-extrabold leading-snug tracking-tight text-[#171936] sm:text-[15.5px] dark:text-white">{st.title}</span>
                      <span className="mt-0.5 block text-[12.5px] leading-snug text-[#62677A] sm:text-[13px] dark:text-slate-300">{st.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </m.ol>
          <m.div className="flex justify-center sm:justify-start sm:pl-10 lg:grow lg:items-end" {...reveal(0.2)}>
            <Link
              to="/features"
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full pappa-cta px-6 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(80,72,229,0.8)] transition-all duration-200 hover:bg-[#4840CF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#5048E5]/30"
            >
              Explore All Features
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </m.div>
          </div>
        </div>
      </Container>
      </div>
    </section>
  );
}
