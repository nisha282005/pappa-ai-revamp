import React from 'react';
import { BellRing, Building2, CalendarCheck, Lock, ShieldCheck, Sparkles } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import Reveal from './Reveal';

/**
 * About: "Why Schools Love Pappa.ai", six cards (3 x 2 on desktop) filled with the color-system
 * color Primary 50 (#F2F1FF). Icon and title share one line.
 */

const BENEFITS = [
  { Icon: CalendarCheck, color: 'text-[#0088E8]', title: 'Save Time Every Day', text: 'Attendance, class schedules and fees in one place, not spread across spreadsheets.' },
  { Icon: BellRing, color: 'text-[#EA6A1F]', title: 'Families Stay Informed', text: 'Real-time updates, read tracking and pickup notifications for parents.' },
  { Icon: ShieldCheck, color: 'text-[#3DA755]', title: 'Safer Arrivals & Pickups', text: 'Monitor student check-ins, check-outs and authorized pickups at the gate.' },
  { Icon: Sparkles, color: 'text-[#E89B00]', title: 'Simple for Everyone', text: 'Clear screens for every role, and one account for every role you hold.' },
  { Icon: Lock, color: 'text-[#D93E39]', title: 'Secure by Default', text: 'Role-based permissions, administrator two-step login, and device and session controls.' },
  { Icon: Building2, color: 'text-[#14A398]', title: 'Ready to Grow', text: 'Run one campus or several branches from a central dashboard.' },
];

export default function AboutBenefits() {
  return (
    <section aria-labelledby="about-benefits-heading" className="bg-white pb-8 font-sans sm:pb-10 lg:pb-12 dark:bg-[#0B0F19]">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className={`inline-flex rounded-full px-3.5 py-1 text-[12.5px] font-bold ${TONES.orange.chip}`}>Benefits</p>
          <h2
            id="about-benefits-heading"
            className="mt-4 text-[28px] font-extrabold leading-[1.14] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[36px] lg:text-[40px] dark:text-white"
          >
            Why Schools Love <span className="text-[#5048E5] dark:text-[#ACA8F8]">Pappa.ai</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-[#62677A] sm:text-[15.5px] dark:text-slate-300">
            Tools that simplify the school day for administrators, teachers and families, all in one connected platform.
          </p>
        </Reveal>

        <div role="list" className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {BENEFITS.map(({ Icon, color, title, text }, i) => (
            <Reveal key={title} delay={0.05 * i} className="h-full">
              <div
                role="listitem"
                className="group flex h-full flex-col rounded-[20px] border border-[#E4E2FF] bg-[#F2F1FF] p-5 shadow-[0_2px_8px_rgba(60,54,173,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_12px_rgba(60,54,173,0.14)] sm:p-6 dark:border-indigo-500/25 dark:bg-[linear-gradient(135deg,#1B1B45_0%,#26206A_100%)]"
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white ${color} shadow-[0_6px_14px_-8px_rgba(60,54,173,0.5)] transition-transform duration-300 group-hover:scale-110 dark:bg-slate-800`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="whitespace-nowrap text-[16px] font-extrabold text-[#171936] sm:text-[16.5px] dark:text-white">{title}</h3>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#394050] dark:text-slate-300">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
