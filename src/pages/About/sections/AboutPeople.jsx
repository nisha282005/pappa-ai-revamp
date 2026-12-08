import React from 'react';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import Reveal from './Reveal';

/**
 * About: "Built for Everyone in the School", the five roles as framed portrait cards on a
 * lavender band (5 across on desktop, 2 or 3 per row below that).
 */

const PEOPLE = [
  { id: 'administrator', name: 'Administrators', role: 'Run the School', alt: 'A smiling school administrator in glasses and a navy blazer, working on a laptop', bg: 'bg-[#FFE7A8]' },
  { id: 'teacher', name: 'Teachers', role: 'Lead the Class', alt: 'A smiling teacher in glasses holding an open book in front of a chalkboard', bg: 'bg-[#D9D2FF]' },
  { id: 'parent', name: 'Parents', role: 'Stay in the Loop', alt: 'Smiling parents and their daughter looking at a phone together', bg: 'bg-[#FFD3E3]' },
  { id: 'student', name: 'Students', role: 'Learn and Grow', alt: 'Smiling students with backpacks outside the school', bg: 'bg-[#BFE6FF]' },
  { id: 'staff', name: 'Staff & Volunteers', role: 'Keep Days Running', alt: 'A smiling staff member with a lanyard, holding a clipboard', bg: 'bg-[#C9EED3]' },
];

export default function AboutPeople() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="about-people-heading"
      className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F1EEFF_40%,#DCD5FF_100%)] pb-14 pt-8 font-sans sm:pb-16 sm:pt-10 lg:pb-16 lg:pt-12 dark:bg-[linear-gradient(180deg,#0B0F19_0%,#14163A_100%)]"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className={`inline-flex rounded-full bg-white px-3.5 py-1 text-[12.5px] font-bold ${TONES.teal.chip}`}>Who It&rsquo;s For</p>
          <h2
            id="about-people-heading"
            className="mt-4 text-[28px] font-extrabold leading-[1.14] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[36px] lg:text-[40px] dark:text-white"
          >
            Built for Everyone in <span className="text-[#5048E5] dark:text-[#ACA8F8]">the School</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-[#62677A] sm:text-[15.5px] dark:text-slate-300">
            Each person gets the screens they need, and anyone with more than one role switches between them with one account.
          </p>
        </Reveal>

        <div role="list" className="mx-auto mt-8 grid max-w-[980px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-9 lg:grid-cols-5">
          {PEOPLE.map(({ id, name, role, alt, bg }, i) => (
            <Reveal key={id} delay={0.06 * i} className={`h-full ${i === PEOPLE.length - 1 ? 'col-span-2 mx-auto w-1/2 sm:col-span-1 sm:w-full' : ''}`}>
              <figure
                role="listitem"
                className="group h-full rounded-[16px] bg-white p-1.5 shadow-[0_18px_36px_-20px_rgba(60,54,173,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_44px_-22px_rgba(60,54,173,0.6)] dark:bg-[#111827]"
              >
                <div className={`overflow-hidden rounded-[11px] ${bg}`}>
                  <img
                    src={`/images/about/roles/${id}.webp`}
                    alt={alt}
                    width={640}
                    height={640}
                    loading="lazy"
                    className="aspect-square w-full object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ height: 'auto' }}
                  />
                </div>
                <figcaption className="px-1.5 pb-1 pt-2">
                  <span className="block text-[13.5px] font-extrabold leading-snug text-[#171936] sm:text-[14px] dark:text-white">{name}</span>
                  <span className="block text-[11.5px] text-[#62677A] dark:text-slate-400">{role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
