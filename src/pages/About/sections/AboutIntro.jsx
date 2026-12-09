import React from 'react';
import { ArrowLeftRight, MonitorSmartphone, School, User, Users } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import { TONES } from '../../../utils/tones';
import Reveal from './Reveal';

/**
 * About: photo on the left, mission and vision on the right, then four product fact cards in a
 * row (icon tile, title, subtitle).
 */

// Facts about the product (not usage numbers).
// "User with swap arrows" for switching roles.
function SwitchRoles(props) {
  return (
    <span className="relative inline-flex" aria-hidden="true">
      <User {...props} />
      <ArrowLeftRight className="absolute -bottom-0.5 -right-2 h-3.5 w-3.5 rounded-full bg-[#ECF8EF] transition-colors duration-300 group-hover:bg-[#6A63E9] sm:h-4 sm:w-4" strokeWidth={2.4} />
    </span>
  );
}

const FACTS = [
  { Icon: Users, tone: 'blue', value: 'Flexible Roles', label: 'Designed for Every School Role' },
  { Icon: SwitchRoles, tone: 'green', value: 'One Account', label: 'Switch Between Your Roles' },
  { Icon: MonitorSmartphone, tone: 'orange', value: 'Web + App', label: 'Access From Anywhere' },
  { Icon: School, tone: 'red', value: 'Multi-Campus', label: 'Manage Every Campus' },
];

export default function AboutIntro() {
  return (
    <section id="mission" aria-labelledby="about-intro-heading" className="bg-white py-12 font-sans sm:py-14 lg:py-16 dark:bg-[#0B0F19]">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <Reveal from="left">
            <div className="overflow-hidden rounded-[24px] shadow-[0_24px_50px_-30px_rgba(23,25,54,0.45)]">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/about/classroom-tablet-640w.webp 640w, /images/about/classroom-tablet-960w.webp 960w, /images/about/classroom-tablet-1365w.webp 1365w"
                  sizes="(min-width: 1024px) 620px, 100vw"
                />
                <img
                  src="/images/about/classroom-tablet-960w.webp"
                  alt="A smiling teacher showing a tablet to two happy students at a classroom table"
                  width={1365}
                  height={1024}
                  className="aspect-[4/3] w-full object-cover"
                  style={{ height: 'auto' }}
                />
              </picture>
            </div>
          </Reveal>

          <Reveal from="right">
            <p className={`inline-flex rounded-full px-3.5 py-1 text-[12.5px] font-bold ${TONES.green.chip}`}>About Pappa.ai</p>
            <h2
              id="about-intro-heading"
              className="mt-4 text-[26px] font-extrabold leading-[1.18] tracking-tight text-[#171936] [text-wrap:balance] sm:text-[32px] dark:text-white"
            >
              To Simplify and Unify School Operations, So Schools Can Focus on Learning.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#62677A] sm:text-[16px] dark:text-slate-300">
              Paper attendance, scattered spreadsheets and missed messages make running a school harder than it needs to be.
              Pappa.ai brings attendance, class schedules, fees, announcements and safe pickups into one place, for every person
              in the school community.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#62677A] sm:text-[16px] dark:text-slate-300">
              Our vision is to be a trusted, all-in-one platform that empowers every school to deliver a better learning
              experience, from the first bell to the final pickup.
            </p>
          </Reveal>
        </div>

        <div role="list" className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {FACTS.map(({ Icon, tone, value, label }, i) => (
            <Reveal key={value} delay={0.06 * i} className="h-full">
              <div
                role="listitem"
                className="group flex h-full flex-col items-center rounded-[20px] border border-[#C8C5FF] bg-white px-3 pb-6 pt-4 text-center shadow-[0_18px_36px_-22px_rgba(79,70,229,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#5048E5] hover:bg-[#5048E5] hover:shadow-[0_26px_44px_-20px_rgba(80,72,229,0.6)] sm:px-5 dark:border-slate-700 dark:bg-none dark:bg-[#111827]"
              >
                <span className={`flex h-12 w-14 items-center justify-center rounded-[14px] ${TONES[tone].icon} transition-[transform,background-color,color] duration-300 group-hover:scale-110 group-hover:bg-white/15 group-hover:text-white sm:h-14 sm:w-16`}>
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="mt-3 text-[17px] font-extrabold leading-tight tracking-tight text-[#171936] transition-colors duration-300 group-hover:text-white sm:text-[21px] dark:text-white">{value}</span>
                <span className="mt-1.5 text-[12.5px] text-[#4D5461] transition-colors duration-300 group-hover:text-[#E4E2FF] sm:text-[14px] dark:text-slate-400">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
