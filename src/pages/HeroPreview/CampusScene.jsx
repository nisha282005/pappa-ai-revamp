import React, { useEffect, useRef } from 'react';

/**
 * Animated campus scene, built from the supplied illustration (content/hero-campus/campus-original.png).
 *
 * The illustration is split into layers by the script kept with the original:
 *   base-*.webp      the scene with the sky filled in where the moving parts were
 *   branch / foliage the cherry branch (top left) and the leaves (top right), swaying in the breeze
 *   flag             the flag cloth, rippling at the pole
 *   clouds-*         the clouds, drifting slowly
 *   leaf-*           the loose leaves and petals in the sky, floating
 * Falling petals are drawn on top, and the layers shift at different depths with the pointer.
 *
 * Everything moves with CSS transforms only (GPU-friendly), pauses while the scene is off screen,
 * and stays still with reduced motion. The people are part of the base picture and do not move;
 * pass `videoSrc` to play a looping clip (for example an image-to-video render of this scene) in
 * place of the still base.
 *
 * Positions are in the illustration's own pixels (1671 x 941) and converted to percentages.
 */

const W = 1671;
const H = 941;
const DIR = '/images/hero-campus/';

// x, y, w, h in illustration pixels; anim = CSS class; depth = parallax strength
const LAYERS = [
  { id: 'clouds-right', x: 1225, y: 85, w: 446, h: 200, anim: 'hc-drift', depth: 0.25 },
  { id: 'clouds-mid', x: 630, y: 280, w: 280, h: 75, anim: 'hc-drift hc-drift-b', depth: 0.25 },
  { id: 'flag', x: 1092, y: 282, w: 50, h: 48, anim: 'hc-flag', depth: 0.45 },
  { id: 'foliage', x: 1494, y: 209, w: 177, h: 199, anim: 'hc-sway-r', depth: 1.1 },
  { id: 'branch', x: 0, y: 0, w: 341, h: 299, anim: 'hc-sway-l', depth: 1.3 },
  { id: 'leaf-0', x: 1288, y: 93, w: 38, h: 34, anim: 'hc-float hc-f1', depth: 0.9 },
  { id: 'leaf-1', x: 327, y: 123, w: 49, h: 40, anim: 'hc-float hc-f2', depth: 1.3 },
  { id: 'leaf-2', x: 299, y: 213, w: 35, h: 30, anim: 'hc-float hc-f3', depth: 1.3 },
  { id: 'leaf-3', x: 888, y: 230, w: 42, h: 34, anim: 'hc-float hc-f2', depth: 0.9 },
  { id: 'leaf-4', x: 22, y: 296, w: 39, h: 31, anim: 'hc-float hc-f1', depth: 1.2 },
  { id: 'leaf-5', x: 9, y: 437, w: 41, h: 41, anim: 'hc-float hc-f3', depth: 1.2 },
  { id: 'leaf-6', x: 34, y: 493, w: 47, h: 40, anim: 'hc-float hc-f1', depth: 1.2 },
];

// Falling petals: start point (percent of the scene), size, timing. A few fewer on phones.
const PETALS = [
  { x: 6, y: -4, s: 1.0, d: 13, delay: 0 },
  { x: 14, y: -6, s: 0.8, d: 15, delay: 3.5 },
  { x: 3, y: 6, s: 0.9, d: 12, delay: 6 },
  { x: 18, y: 2, s: 0.7, d: 16, delay: 8.5, wide: true },
  { x: 10, y: -2, s: 1.1, d: 14, delay: 10.5, wide: true },
  { x: 22, y: -5, s: 0.75, d: 17, delay: 1.8, wide: true },
  { x: 8, y: 10, s: 0.85, d: 13, delay: 12, wide: true },
];

const pct = (v, of) => `${(v / of) * 100}%`;

export default function CampusScene({ videoSrc, className = '' }) {
  const boxRef = useRef(null);

  // Pointer parallax (fine pointers only) and pausing while off screen.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(([e]) => box.toggleAttribute('data-paused', !e.isIntersecting), { threshold: 0 });
      io.observe(box);
    }
    if (reduce || !fine) return () => io?.disconnect();

    let raf = 0;
    let nx = 0;
    let ny = 0;
    const apply = () => {
      raf = 0;
      box.style.setProperty('--hc-px', nx.toFixed(3));
      box.style.setProperty('--hc-py', ny.toFixed(3));
    };
    const onMove = (e) => {
      const r = box.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      nx = 0;
      ny = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Each depth group moves by (pointer position x strength); the base moves least.
  const shift = (depth) => ({
    transform: `translate3d(calc(var(--hc-px, 0) * ${-depth * 14}px), calc(var(--hc-py, 0) * ${-depth * 9}px), 0)`,
  });

  return (
    <div ref={boxRef} className={`hc-box relative h-full w-full overflow-hidden bg-[#DCE3FB] ${className}`}>
      <style>{`
        .hc-box { container-type: size; }
        /* The scene keeps its proportions and covers the box, like object-fit: cover. */
        .hc-stage {
          position: absolute; left: 50%; top: 50%;
          width: max(104cqw, calc(104cqh * ${W} / ${H}));
          aspect-ratio: ${W} / ${H};
          transform: translate(-50%, -50%);
        }
        /* Phones: keep the teacher and student and the school entrance in view. */
        @media (max-width: 767px) { .hc-stage { transform: translate(-37%, -50%); } }
        .hc-depth { position: absolute; inset: 0; transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }
        .hc-layer { position: absolute; display: block; max-width: none; height: auto; user-select: none; pointer-events: none; }
        .hc-box[data-paused] * { animation-play-state: paused !important; }

        .hc-sway-l { transform-origin: 0% 0%; animation: hc-sway-l 7s ease-in-out infinite alternate; }
        @keyframes hc-sway-l { from { transform: rotate(-0.8deg); } to { transform: rotate(1.1deg); } }
        .hc-sway-r { transform-origin: 100% 100%; animation: hc-sway-r 6s ease-in-out infinite alternate; }
        @keyframes hc-sway-r { from { transform: rotate(1.2deg); } to { transform: rotate(-1deg); } }
        .hc-flag { transform-origin: 0% 50%; animation: hc-flag 1.8s ease-in-out infinite alternate; }
        @keyframes hc-flag { 0% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-5deg) scaleX(0.94); } 100% { transform: skewY(3deg) scaleX(0.97); } }
        .hc-drift { animation: hc-drift 38s ease-in-out infinite alternate; }
        .hc-drift-b { animation-duration: 46s; animation-direction: alternate-reverse; }
        @keyframes hc-drift { from { transform: translateX(-1.8%); } to { transform: translateX(1.8%); } }
        .hc-float { animation: hc-float 6s ease-in-out infinite alternate; }
        .hc-f2 { animation-duration: 7.5s; animation-delay: -2s; }
        .hc-f3 { animation-duration: 5.2s; animation-delay: -3.5s; }
        @keyframes hc-float { from { transform: translate(-4px, -5px) rotate(-8deg); } to { transform: translate(5px, 6px) rotate(9deg); } }

        .hc-petal {
          position: absolute; width: 1.1%; aspect-ratio: 1 / 0.72; border-radius: 80% 10% 80% 10%;
          background: radial-gradient(circle at 30% 30%, #FFE4EC, #F7A8C0 70%);
          opacity: 0; animation: hc-fall linear infinite; will-change: transform, opacity;
        }
        @keyframes hc-fall {
          0% { opacity: 0; transform: translate3d(0, 0, 0) rotate(0deg); }
          8% { opacity: 0.95; }
          50% { transform: translate3d(9cqw, 30cqh, 0) rotate(200deg); }
          85% { opacity: 0.9; }
          100% { opacity: 0; transform: translate3d(16cqw, 62cqh, 0) rotate(420deg); }
        }
        @media (max-width: 767px) { .hc-petal-wide { display: none; } }
        @media (prefers-reduced-motion: reduce) {
          .hc-box * { animation: none !important; }
          .hc-petal { display: none; }
          .hc-depth { transition: none; transform: none !important; }
        }
      `}</style>

      <div className="hc-stage">
        {/* Base: the still scene (or a looping video of it) */}
        <div className="hc-depth" style={shift(0.35)}>
          {videoSrc ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={videoSrc}
              poster={`${DIR}base-full.webp`}
              muted
              loop
              autoPlay
              playsInline
              aria-hidden="true"
            />
          ) : (
            <img
              src={`${DIR}base-full.webp`}
              srcSet={`${DIR}base-960.webp 960w, ${DIR}base-full.webp 1671w`}
              sizes="100vw"
              width={W}
              height={H}
              alt=""
              fetchPriority="high"
              draggable={false}
              className="hc-layer inset-0"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>

        {/* Moving layers, grouped by depth so each group shifts with the pointer by its own amount */}
        {[...new Set(LAYERS.map((l) => l.depth))].map((depth) => (
          <div key={depth} className="hc-depth" style={shift(depth)} aria-hidden="true">
            {LAYERS.filter((l) => l.depth === depth).map((l) => (
              <img
                key={l.id}
                src={`${DIR}${l.id}.webp`}
                width={l.w}
                height={l.h}
                alt=""
                decoding="async"
                draggable={false}
                className={`hc-layer ${l.anim}`}
                style={{ left: pct(l.x, W), top: pct(l.y, H), width: pct(l.w, W) }}
              />
            ))}
          </div>
        ))}

        {/* Falling petals from the cherry branch */}
        <div className="hc-depth" style={shift(1.6)} aria-hidden="true">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className={`hc-petal ${p.wide ? 'hc-petal-wide' : ''}`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                scale: String(p.s),
                animationDuration: `${p.d}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
