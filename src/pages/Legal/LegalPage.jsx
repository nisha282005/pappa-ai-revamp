import React, { useEffect } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import Container from '../../components/common/Container';

/**
 * Shared layout for the legal pages (Privacy Policy, Terms & Conditions), in a plain document
 * style: a light lavender banner (theme gradient) (title, Last Updated or a short line), then
 * the text in one centered reading column with large section headings and simple bullet lists.
 *
 * Section shape: { id, title, blocks?, body?: string[], list?: string[], highlight?: string, contact? }
 * - blocks: an ordered list of { p: 'text' }, { h3: '3.1 Title' } and { list: ['item', ...] }.
 *   (body + list are the short form: paragraphs, then one list.)
 * - Text may mark bold with **double asterisks**, e.g. '**Camera:** Where a user ...'.
 * - contact: { text, heading?, lines: [{ label, value, href? }], note? }; lines with an empty
 *   value are hidden. The older { text, email, website } form still works.
 * Banner: "Effective Date ... · Last Updated ..." when dates are given, otherwise the intro line.
 * (Icon is accepted but not shown in this style.)
 */

const EASE = [0.22, 1, 0.36, 1];

/** Renders **bold** runs inside a string. */
function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-bold text-[#171936] dark:text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2 pl-1">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5048E5] dark:bg-[#ACA8F8]" />
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Turns the short form (body, list, highlight) into blocks. */
function toBlocks({ blocks, body = [], list, highlight }) {
  if (blocks) return blocks;
  const mark = (t) => (highlight && t.includes(highlight) ? t.replace(highlight, `**${highlight}**`) : t);
  return [...body.map((t) => ({ p: mark(t) })), ...(list ? [{ list }] : [])];
}

function Contact({ contact }) {
  const lines = contact.lines || [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { label: 'Website', value: contact.website?.replace(/^https?:\/\//, ''), href: contact.website },
  ];
  return (
    <>
      <p>{contact.text}</p>
      {contact.heading && <p className="font-bold text-[#171936] dark:text-white">{contact.heading}</p>}
      <ul className="space-y-1.5">
        {lines
          .filter((l) => l.value)
          .map(({ label, value, href }) => (
            <li key={label}>
              <strong className="font-semibold text-[#171936] dark:text-white">{label}: </strong>
              {href ? (
                <a href={href} className="font-semibold text-[#5048E5] underline-offset-4 hover:underline dark:text-[#ACA8F8]">
                  {value}
                </a>
              ) : (
                value
              )}
            </li>
          ))}
      </ul>
      {contact.note && <p>{contact.note}</p>}
    </>
  );
}

export default function LegalPage({ pageId, title, accent, intro, effectiveDate, lastUpdated, sections }) {
  const dates = [effectiveDate && `Effective Date: ${effectiveDate}`, lastUpdated && `Last Updated: ${lastUpdated}`].filter(Boolean).join('  ·  ');
  const reduce = useReducedMotion();
  const rise = (d = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } };

  useEffect(() => {
    document.title = `${title} ${accent} | Pappa.ai`;
  }, [title, accent]);

  return (
    <div className="w-full bg-white font-sans transition-colors duration-200 dark:bg-[#0B0F19]">
      {/* Light banner on the theme gradient, with soft lavender light */}
      <section
        aria-labelledby={`${pageId}-title`}
        className="pappa-hero-under-header relative w-full overflow-hidden rounded-b-[28px] bg-[linear-gradient(180deg,#FFFFFF_0%,#F2F1FF_38%,#E4E2FF_70%,#C8C5FF_100%)] dark:bg-[linear-gradient(180deg,#0B0F19_0%,#14163A_100%)] pb-14 pt-[120px] sm:rounded-b-[36px] sm:pb-16 sm:pt-[136px] lg:pb-20 lg:pt-[150px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-[10%] top-[10%] h-[120%] w-[22%] rotate-[14deg] bg-[linear-gradient(180deg,rgba(124,108,242,0)_0%,rgba(172,168,248,0.35)_50%,rgba(124,108,242,0)_100%)] blur-3xl" />
          <div className="absolute left-[30%] -top-[20%] h-[120%] w-[10%] rotate-[8deg] bg-[linear-gradient(180deg,rgba(172,168,248,0)_0%,rgba(255,255,255,0.6)_50%,rgba(172,168,248,0)_100%)] blur-2xl" />
          <div className="absolute right-[6%] -top-[10%] h-[120%] w-[18%] -rotate-[12deg] bg-[linear-gradient(180deg,rgba(80,72,229,0)_0%,rgba(172,168,248,0.4)_55%,rgba(80,72,229,0)_100%)] blur-3xl" />
          <div className="absolute -bottom-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.7),rgba(255,255,255,0))]" />
        </div>
        <Container className="relative text-center">
          <m.h1
            {...rise()}
            id={`${pageId}-title`}
            className="text-[34px] font-extrabold leading-[1.1] tracking-tight text-[#171936] sm:text-[44px] lg:text-[52px] dark:text-white"
          >
            {title} <span className="text-[#5048E5] dark:text-[#ACA8F8]">{accent}</span>
          </m.h1>
          <m.p {...rise(0.1)} className="mx-auto mt-3 max-w-[58ch] text-[14.5px] leading-relaxed text-[#4D5461] sm:text-[15.5px] dark:text-slate-300">
            {dates || intro}
          </m.p>
        </Container>
      </section>

      {/* Document */}
      <section className="relative py-12 sm:py-14 lg:py-16">

        <Container>
          <article className="mx-auto max-w-[780px]">
            {dates && intro && (
              <p className="mb-10 text-[16px] leading-[1.75] text-[#4D5461] dark:text-slate-300">{intro}</p>
            )}

            {sections.map((sec, i) => (
              <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-heading`} className={`scroll-mt-28 ${i ? 'mt-10 sm:mt-12' : ''}`}>
                <h2
                  id={`${sec.id}-heading`}
                  className="text-[16px] font-extrabold leading-tight tracking-tight text-[#171936] sm:text-[24px] dark:text-white"
                >
                  <span className="mr-2 align-[0.04em] text-[14px] text-[#5048E5] sm:text-[20px] dark:text-[#ACA8F8]">{i + 1}.</span>
                  {sec.title}
                </h2>

                <div className="mt-3.5 space-y-3 text-[15.5px] leading-[1.75] text-[#4D5461] sm:text-[16px] dark:text-slate-300">
                  {sec.contact ? (
                    <Contact contact={sec.contact} />
                  ) : (
                    toBlocks(sec).map((blk, k) => {
                      if (blk.h3) {
                        const [, num, rest] = blk.h3.match(/^(\d+(?:\.\d+)*)\s+(.*)$/) || [null, '', blk.h3];
                        return (
                          <h3 key={k} className="!mt-6 text-[15px] font-bold leading-snug text-[#171936] sm:text-[18px] dark:text-white">
                            {num && <span className="mr-2 text-[13px] text-[#5048E5] sm:text-[16px] dark:text-[#ACA8F8]">{num}</span>}
                            {rest}
                          </h3>
                        );
                      }
                      if (blk.list) return <Bullets key={k} items={blk.list} />;
                      return (
                        <p key={k}>
                          <Rich text={blk.p} />
                        </p>
                      );
                    })
                  )}
                </div>
              </section>
            ))}
          </article>
        </Container>
      </section>
    </div>
  );
}
