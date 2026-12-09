import React from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { Bell, BookOpen, CalendarCheck, Check, ClipboardCheck, GraduationCap, Heart, ListChecks, Megaphone, ShieldCheck, UserCheck, Globe } from '../../../components/common/icons';

/**
 * Motion graphics for the four How It Works steps (drawn in SVG, 600 x 400).
 *
 *  01 Set Up Your Institution   a setup checklist ticks off while a progress bar fills
 *  02 Connect Everyone          pulses travel from Pappa.ai to each role
 *  03 Manage Daily Operations   attendance bars grow, tasks tick, an announcement arrives,
 *                               a leave request is approved
 *  04 Stay Updated Anywhere     a notification appears on the laptop and syncs to tablet and phone
 *
 * Only real Pappa.ai areas are named; no figures or data are shown. Every loop is seamless.
 * With "reduce motion" on, each scene shows its finished state, still.
 * Colors follow the site palette and switch with the theme.
 */

/* ----------------------------- shared helpers ----------------------------- */

const FONT = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
const FIT = { width: '100%', height: '100%' }; // beats the global svg reset (height: auto)
const SCALE_ORIGIN = { transformBox: 'fill-box', transformOrigin: 'center' };
const GROW_UP = { transformBox: 'fill-box', transformOrigin: '50% 100%' }; // bars grow from their base

const C = {
  surface: 'fill-white dark:fill-slate-900',
  panel: 'fill-[#F8FAFC] dark:fill-slate-800/70',
  border: 'stroke-[#E5E7EB] dark:stroke-slate-700',
  bar: 'fill-[#E2E8F0] dark:fill-slate-700',
  text: 'fill-[#0F172A] dark:fill-white',
  muted: 'fill-[#64748B] dark:fill-slate-400',
  brand: 'fill-[#4F46E5] dark:fill-indigo-400',
  device: 'fill-[#1E293B] dark:fill-slate-700',
  base: 'fill-[#CBD5E1] dark:fill-slate-600',
  tone: {
    indigo: ['fill-[#E8EAFE] dark:fill-indigo-500/20', 'text-[#4338CA] dark:text-indigo-300', 'fill-[#4338CA] dark:fill-indigo-300'],
    mint: ['fill-[#DDF4E7] dark:fill-emerald-500/20', 'text-[#166534] dark:text-emerald-300', 'fill-[#16A34A] dark:fill-emerald-400'],
    peach: ['fill-[#FFF0D9] dark:fill-orange-500/20', 'text-[#9A3412] dark:text-orange-300', 'fill-[#EA580C] dark:fill-orange-400'],
    pink: ['fill-[#FCE4EC] dark:fill-pink-500/20', 'text-[#9D174D] dark:text-pink-300', 'fill-[#DB2777] dark:fill-pink-400'],
    sky: ['fill-[#E0F2FE] dark:fill-sky-500/20', 'text-[#075985] dark:text-sky-300', 'fill-[#0284C7] dark:fill-sky-400'],
  },
};

/** Returns animation props, or nothing when motion is reduced (elements keep their final state). */
function useAnim() {
  const still = Boolean(useReducedMotion());
  return (frames, duration, times, extra = {}) => {
    if (still) return {};
    const initial = {};
    for (const [k, v] of Object.entries(frames)) initial[k] = Array.isArray(v) ? v[0] : v;
    return { initial, animate: frames, transition: { duration, times, ease: 'easeInOut', repeat: Infinity, ...extra } };
  };
}

function Scene({ label, children }) {
  return (
    <svg
      viewBox="0 0 600 400"
      role="img"
      aria-label={label}
      style={{ ...FIT, ...FONT }}
      className="select-none [filter:drop-shadow(0_24px_36px_rgba(79,70,229,0.14))_drop-shadow(0_6px_12px_rgba(15,23,42,0.05))] dark:[filter:drop-shadow(0_24px_40px_rgba(0,0,0,0.5))]"
    >
      {children}
    </svg>
  );
}

/** A tick in a filled circle. */
function Tick({ cx, cy, r = 10, cls = C.brand }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} className={cls} />
      <path d={`M${cx - r * 0.42} ${cy}l${r * 0.3} ${r * 0.3} ${r * 0.55}-${r * 0.6}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Small notification card: bell circle and two text bars. */
function Notification({ x, y, w = 150, tone = 'pink' }) {
  const [, , solid] = C.tone[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={11} className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
      <circle cx={x + 20} cy={y + 20} r={11} className={solid} />
      <Bell x={x + 13} y={y + 13} size={14} color="#fff" strokeWidth={2.2} />
      <rect x={x + 38} y={y + 12} width={w * 0.5} height={6} rx={3} className={C.bar} />
      <rect x={x + 38} y={y + 23} width={w * 0.34} height={6} rx={3} className={C.bar} />
    </g>
  );
}

/* --------------------------------- 01 SETUP -------------------------------- */

function SetupScene() {
  const a = useAnim();
  const D = 7;
  const rows = ['Branches', 'Academic Year', 'Grades & Sections', 'Classes'];
  // row i completes at these points in the loop
  const done = [0.18, 0.32, 0.46, 0.6];
  return (
    <Scene label="Animation: the institution setup checklist completes step by step: branches, academic year, grades and sections, classes">
      {/* laptop */}
      <rect x="80" y="34" width="440" height="268" rx="16" className={C.device} />
      <rect x="92" y="46" width="416" height="244" rx="8" className={C.surface} />
      <path d="M48 302 H552 L532 322 H68 Z" className={C.base} />
      <rect x="262" y="302" width="76" height="6" rx="3" className="fill-[#94A3B8] dark:fill-slate-500" />
      {/* sidebar */}
      <rect x="92" y="46" width="92" height="244" rx="8" className={C.panel} />
      {[74, 98, 122, 146].map((y, i) => (
        <rect key={y} x="106" y={y} width={i === 0 ? 62 : 52} height="9" rx="4.5" className={i === 0 ? C.brand : C.bar} />
      ))}
      {/* title + progress */}
      <text x="202" y="80" className={C.text} fontSize="16" fontWeight="800">Institution Setup</text>
      <rect x="202" y="92" width="286" height="7" rx="3.5" className={C.bar} />
      <m.rect
        x="202" y="92" height="7" rx="3.5" width="286" className={C.brand}
        {...a({ width: [0, 0, 72, 143, 214, 286, 286, 0] }, D, [0, 0.06, done[0], done[1], done[2], done[3], 0.92, 1])}
      />
      {/* checklist */}
      {rows.map((label, i) => {
        const y = 128 + i * 40;
        const t = done[i];
        return (
          <g key={label}>
            <rect x="202" y={y - 15} width="286" height="32" rx="9" className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
            <circle cx="222" cy={y + 1} r="9" fill="none" strokeWidth="1.6" className="stroke-[#CBD5E1] dark:stroke-slate-600" />
            <text x="240" y={y + 6} className={C.text} fontSize="13" fontWeight="600">{label}</text>
            {/* typing field */}
            <rect x="398" y={y - 4} width="76" height="10" rx="5" className={C.bar} />
            <m.rect x="398" y={y - 4} height="10" rx="5" width="58" className="fill-[#C7D2FE] dark:fill-indigo-400/40"
              {...a({ width: [0, 0, 58, 58, 0] }, D, [0, Math.max(t - 0.12, 0.01), t - 0.02, 0.92, 1])} />
            <m.g style={SCALE_ORIGIN} {...a({ opacity: [0, 0, 1, 1, 0], scale: [0.4, 0.4, 1, 1, 0.4] }, D, [0, t - 0.02, t + 0.03, 0.92, 1])}>
              <Tick cx={222} cy={y + 1} r={9} />
            </m.g>
          </g>
        );
      })}
      {/* setup complete */}
      <m.g style={SCALE_ORIGIN} {...a({ opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.9], y: [8, 8, 0, 0, 4] }, D, [0, 0.64, 0.7, 0.92, 1])}>
        <rect x="378" y="14" width="168" height="40" rx="20" className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
        <Tick cx={400} cy={34} r={11} cls={C.tone.mint[2]} />
        <text x="418" y="39" className={C.text} fontSize="13" fontWeight="700">Setup complete</text>
      </m.g>
    </Scene>
  );
}

/* -------------------------------- 02 CONNECT ------------------------------- */

function ConnectScene() {
  const a = useAnim();
  const center = { x: 300, y: 196 };
  const roles = [
    { label: 'Admin', x: 300, y: 60, tone: 'indigo', Icon: ShieldCheck },
    { label: 'Teacher', x: 470, y: 150, tone: 'sky', Icon: GraduationCap },
    { label: 'Parent', x: 410, y: 320, tone: 'pink', Icon: Heart },
    { label: 'Student', x: 190, y: 320, tone: 'peach', Icon: BookOpen },
    { label: 'Staff', x: 130, y: 150, tone: 'mint', Icon: UserCheck },
  ];
  const P = 2.6; // pulse period
  return (
    <Scene label="Animation: Pappa.ai at the center, connecting admins, teachers, parents, students and staff">
      {roles.map((r) => (
        <line key={`l-${r.label}`} x1={center.x} y1={center.y} x2={r.x} y2={r.y} strokeWidth="1.6" strokeDasharray="5 6" className="stroke-[#C7D2FE] dark:stroke-indigo-400/40" />
      ))}
      {/* pulses traveling out to each role */}
      {roles.map((r, i) => (
        <m.circle key={`p-${r.label}`} r="5" className={C.brand} cx={r.x} cy={r.y}
          {...a({ cx: [center.x, center.x, r.x, r.x], cy: [center.y, center.y, r.y, r.y], opacity: [0, 1, 1, 0] }, P, [0, 0.05, 0.6, 0.75], { delay: i * 0.4, ease: 'easeOut' })} />
      ))}
      {/* role nodes */}
      {roles.map((r, i) => {
        const [fill, ink] = C.tone[r.tone];
        return (
          <g key={r.label}>
            <m.g style={SCALE_ORIGIN} {...a({ scale: [1, 1, 1.1, 1] }, P, [0, 0.55, 0.68, 0.85], { delay: i * 0.4 })}>
              <circle cx={r.x} cy={r.y} r="30" className={`${fill}`} />
              <circle cx={r.x} cy={r.y} r="30" fill="none" strokeWidth="1.5" className="stroke-white/80 dark:stroke-white/10" />
              <r.Icon x={r.x - 13} y={r.y - 13} size={26} strokeWidth={1.9} className={ink} />
            </m.g>
            <text x={r.x} y={r.y + 50} textAnchor="middle" className={C.text} fontSize="13" fontWeight="700">{r.label}</text>
          </g>
        );
      })}
      {/* center: Pappa.ai */}
      <m.circle cx={center.x} cy={center.y} r="46" fill="none" strokeWidth="2" className="stroke-[#A5B4FC] dark:stroke-indigo-400/60"
        {...a({ r: [46, 74], opacity: [0.6, 0] }, 2.2, [0, 1], { ease: 'easeOut' })} />
      <circle cx={center.x} cy={center.y} r="46" className={C.surface} />
      <circle cx={center.x} cy={center.y} r="46" fill="none" strokeWidth="2" className="stroke-[#C7D2FE] dark:stroke-indigo-400/50" />
      <image href="/images/logo/pappa-logo-mark.webp" x={center.x - 22} y={center.y - 30} width="44" height="59" />
    </Scene>
  );
}

/* ------------------------------- 03 OPERATIONS ----------------------------- */

function OperationsScene() {
  const a = useAnim();
  const D = 6;
  const tile = (x, y, title, tone, Icon) => {
    const [fill, ink] = C.tone[tone];
    return (
      <g>
        <rect x={x} y={y} width="210" height="134" rx="14" className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
        <rect x={x + 14} y={y + 14} width="22" height="22" rx="7" className={fill} />
        <Icon x={x + 18} y={y + 18} size={14} strokeWidth={2.2} className={ink} />
        <text x={x + 44} y={y + 30} className={C.text} fontSize="13.5" fontWeight="700">{title}</text>
      </g>
    );
  };
  const bars = [44, 64, 36, 72, 56];
  return (
    <Scene label="Animation: a daily dashboard where attendance updates, tasks are completed, an announcement arrives and a leave request is approved">
      <rect x="58" y="22" width="484" height="356" rx="18" className={C.panel} />
      <circle cx="80" cy="44" r="4" className={C.bar} />
      <circle cx="94" cy="44" r="4" className={C.bar} />
      <circle cx="108" cy="44" r="4" className={C.bar} />
      <text x="78" y="78" className={C.text} fontSize="17" fontWeight="800">Today</text>

      {/* Attendance */}
      {tile(78, 92, 'Attendance', 'sky', CalendarCheck)}
      {bars.map((h, i) => (
        <m.rect key={i} x={102 + i * 34} width="18" rx="5" y={210 - h} height={h} className={C.tone.sky[2]} style={GROW_UP}
          {...a({ scaleY: [0.08, 1, 1, 0.08] }, D, [0, 0.22, 0.9, 1], { delay: i * 0.08 })} />
      ))}
      <rect x="96" y="210" width="174" height="2" rx="1" className={C.bar} />

      {/* Tasks */}
      {tile(312, 92, 'Tasks', 'mint', ListChecks)}
      {[0, 1, 2].map((i) => {
        const y = 150 + i * 24;
        const t = 0.2 + i * 0.14;
        return (
          <g key={i}>
            <circle cx="334" cy={y} r="8" fill="none" strokeWidth="1.5" className="stroke-[#CBD5E1] dark:stroke-slate-600" />
            <rect x="350" y={y - 4} width={[110, 84, 98][i]} height="8" rx="4" className={C.bar} />
            <m.g style={SCALE_ORIGIN} {...a({ opacity: [0, 0, 1, 1, 0], scale: [0.4, 0.4, 1, 1, 0.4] }, D, [0, t, t + 0.05, 0.9, 1])}>
              <Tick cx={334} cy={y} r={8} cls={C.tone.mint[2]} />
            </m.g>
          </g>
        );
      })}

      {/* Announcements */}
      {tile(78, 238, 'Announcements', 'pink', Megaphone)}
      <g opacity="0.45"><Notification x={94} y={318} w={176} tone="pink" /></g>
      <m.g {...a({ x: [60, 60, 0, 0, 0], opacity: [0, 0, 1, 1, 0] }, D, [0, 0.3, 0.4, 0.9, 1])}>
        <Notification x={94} y={276} w={176} tone="pink" />
      </m.g>

      {/* Approvals */}
      {tile(312, 238, 'Approvals', 'peach', ClipboardCheck)}
      <text x="328" y="300" className={C.muted} fontSize="12.5" fontWeight="600">Leave request</text>
      <rect x="328" y="312" width="72" height="8" rx="4" className={C.bar} />
      {/* button: Approve -> Approved */}
      <m.g {...a({ opacity: [1, 1, 0, 0, 1] }, D, [0, 0.55, 0.6, 0.92, 1])}>
        <rect x="430" y="292" width="76" height="30" rx="15" className={C.brand} />
        <text x="468" y="312" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Approve</text>
      </m.g>
      <m.g style={SCALE_ORIGIN} {...a({ opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.9] }, D, [0, 0.56, 0.62, 0.92, 1])}>
        <rect x="424" y="292" width="88" height="30" rx="15" className={C.tone.mint[0]} />
        <Check x={434} y={300} size={14} strokeWidth={3} className={C.tone.mint[1]} />
        <text x="476" y="312" textAnchor="middle" className="fill-[#166534] dark:fill-emerald-300" fontSize="12" fontWeight="700">Approved</text>
      </m.g>
    </Scene>
  );
}

/* -------------------------------- 04 ANYWHERE ------------------------------ */

function MiniScreen({ x, y, w, h }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h * 0.12} className="fill-[#EEF2FF] dark:fill-indigo-500/15" />
      <rect x={x + w * 0.08} y={y + h * 0.2} width={w * 0.5} height={Math.max(h * 0.05, 4)} rx="2" className={C.bar} />
      <rect x={x + w * 0.08} y={y + h * 0.32} width={w * 0.38} height={h * 0.22} rx="4" className="fill-[#E0F2FE] dark:fill-sky-500/15" />
      <rect x={x + w * 0.54} y={y + h * 0.32} width={w * 0.38} height={h * 0.22} rx="4" className="fill-[#DDF4E7] dark:fill-emerald-500/15" />
      <rect x={x + w * 0.08} y={y + h * 0.62} width={w * 0.84} height={Math.max(h * 0.05, 4)} rx="2" className={C.bar} />
      <rect x={x + w * 0.08} y={y + h * 0.72} width={w * 0.6} height={Math.max(h * 0.05, 4)} rx="2" className={C.bar} />
    </g>
  );
}

function AnywhereScene() {
  const a = useAnim();
  const D = 6;
  const pop = (t) => a({ opacity: [0, 0, 1, 1, 0], scale: [0.6, 0.6, 1, 1, 0.8] }, D, [0, t, t + 0.05, 0.9, 1]);
  return (
    <Scene label="Animation: a school update appears on a laptop, then syncs to a tablet and a phone">
      {/* sync path */}
      <path d="M200 92 C 300 30, 380 30, 430 74 S 520 90, 540 118" fill="none" strokeWidth="1.6" strokeDasharray="5 6" className="stroke-[#C7D2FE] dark:stroke-indigo-400/40" />
      <m.circle r="5" className={C.brand} cx="430" cy="74"
        {...a({ cx: [200, 200, 430, 430], cy: [92, 92, 74, 74], opacity: [0, 1, 1, 0] }, D, [0, 0.22, 0.38, 0.42])} />
      <m.circle r="5" className={C.brand} cx="540" cy="118"
        {...a({ cx: [430, 430, 540, 540], cy: [74, 74, 118, 118], opacity: [0, 1, 1, 0] }, D, [0, 0.44, 0.58, 0.62])} />

      {/* laptop */}
      <rect x="30" y="110" width="320" height="196" rx="12" className={C.device} />
      <rect x="40" y="120" width="300" height="176" rx="6" className={C.surface} />
      <MiniScreen x={40} y={120} w={300} h={176} />
      <path d="M8 306 H372 L356 322 H24 Z" className={C.base} />
      {/* tablet */}
      <rect x="374" y="96" width="140" height="196" rx="14" className={C.device} />
      <rect x="382" y="104" width="124" height="180" rx="8" className={C.surface} />
      <MiniScreen x={382} y={104} w={124} h={180} />
      {/* phone */}
      <rect x="520" y="140" width="72" height="146" rx="14" className={C.device} />
      <rect x="525" y="147" width="62" height="132" rx="9" className={C.surface} />
      <MiniScreen x={525} y={147} w={62} h={132} />

      {/* the same update on each device */}
      <m.g style={SCALE_ORIGIN} {...pop(0.08)}><Notification x={150} y={186} w={170} tone="indigo" /></m.g>
      <m.g style={SCALE_ORIGIN} {...pop(0.4)}><Notification x={388} y={170} w={112} tone="indigo" /></m.g>
      <m.g style={SCALE_ORIGIN} {...pop(0.6)}>
        <rect x="528" y="190" width="56" height="30" rx="8" className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
        <circle cx="542" cy="205" r="8" className={C.tone.indigo[2]} />
        <Bell x={537} y={200} size={10} color="#fff" strokeWidth={2.4} />
        <rect x="554" y="200" width="24" height="4" rx="2" className={C.bar} />
        <rect x="554" y="208" width="16" height="4" rx="2" className={C.bar} />
      </m.g>

      {/* label */}
      <rect x="216" y="346" width="168" height="34" rx="17" className={`${C.surface} ${C.border}`} strokeWidth="1.2" />
      <Globe x={232} y={354} size={18} strokeWidth={2} className="text-[#4F46E5] dark:text-indigo-400" />
      <text x="256" y="368" className={C.text} fontSize="13" fontWeight="700">Access Anywhere</text>
    </Scene>
  );
}

const SCENES = [SetupScene, ConnectScene, OperationsScene, AnywhereScene];

export default function StepScene({ step }) {
  const S = SCENES[step] || SetupScene;
  return <S />;
}
