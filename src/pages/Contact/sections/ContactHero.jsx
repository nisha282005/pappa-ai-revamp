import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from '../../../components/common/icons';
import Container from '../../../components/common/Container';
import Badge from '../../../components/common/Badge';
import { CONTACT_CONFIG } from '../../../data/contact';

const DETAILS = [
  { icon: Mail, label: 'Email', value: 'pappa.ai@maitsys.com', href: 'mailto:pappa.ai@maitsys.com', color: 'text-[#5048E5] dark:text-[#ACA8F8]' },
  { icon: Phone, label: 'Phone', value: '+1 (978) 472-2177', href: 'tel:+19784722177', color: 'text-[#3DA755] dark:text-[#A9DEB4]' },
  { icon: MapPin, label: 'Address', value: '1 Marina Park Drive, Boston, MA 02210', color: 'text-[#EA6A1F] dark:text-[#FDBA8C]' },
];

const EMPTY = { name: '', email: '', subject: '', message: '' };

const LABEL = 'block text-sm font-semibold text-[#0F172A] dark:text-white mb-1.5';
const FIELD =
  'w-full rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0B0F19] px-4 text-[15px] text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 hover:border-[#CBD5E1] dark:hover:border-slate-600 focus:border-[#4F46E5] dark:focus:border-indigo-400 focus:outline-none transition-colors duration-200';

/* Background: soft lavender waves with fine flowing lines (public/images/contact/contact-bg.webp).
   Phones: no image, just the plain soft lavender gradient of the section.
   Dark mode keeps the plain dark gradient instead. */
function WaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden bg-cover bg-center bg-no-repeat sm:block dark:hidden sm:dark:hidden"
      style={{ backgroundImage: "url('/images/contact/contact-bg.webp')" }}
    />
  );
}

function Required() {
  return (
    <span className="text-[#DC2626] dark:text-red-400" aria-hidden="true">
      {' '}*
    </span>
  );
}

/**
 * Contact page hero: intro, school illustration and highlights on the left,
 * "Send Us a Message" form on the right. On phones the form comes straight
 * after the intro.
 *
 * Required fields use the browser's built-in validation (a small native prompt),
 * so no error text is added to the layout.
 *
 * A link can pre-select the subject with ?subject=<key> (see CONTACT_CONFIG.subjectKeys); for
 * example Book a Demo opens /contact?subject=demo with "Schedule a Demo" chosen.
 *
 * Note: there is no backend yet. Submitting shows the success state, but the
 * message is not sent anywhere.
 */
export default function ContactHero() {
  const [params] = useSearchParams();
  const presetSubject = CONTACT_CONFIG.subjectKeys[params.get('subject')] || '';
  const [form, setForm] = useState(() => ({ ...EMPTY, subject: presetSubject }));

  // Arriving from another link while already on this page: pick up the new subject.
  useEffect(() => {
    if (presetSubject) setForm((f) => ({ ...f, subject: presetSubject }));
  }, [presetSubject]);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(null);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: connect to the real contact endpoint. For now this only simulates sending.
    setTimeout(() => {
      setSubmitting(false);
      setSent({ ...form });
    }, 500);
  };

  const reset = () => {
    setForm({ ...EMPTY, subject: presetSubject });
    setSent(null);
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAFAFF] via-[#F5F4FF] to-[#EFEDFE] dark:from-[#0B0F19] dark:via-[#0B0F19] dark:to-[#111433] min-h-[100svh] flex items-center pt-[88px] pb-14 sm:pt-[104px] lg:pt-[96px] lg:pb-16 font-sans transition-colors duration-200"
    >
      <WaveBackground />

      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8 xl:gap-x-20">
          {/* Intro */}
          <div className="lg:col-start-1 lg:row-start-1">
            <Badge variant="pink" icon={Mail} className="mb-4">
              Contact Us
            </Badge>
            <h1
              id="contact-heading"
              className="text-[32px] sm:text-[38px] lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-[#0F172A] dark:text-white [text-wrap:balance]"
            >
              Let&rsquo;s Talk About Your School&rsquo;s Needs
            </h1>
            <p className="mt-3 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Have a question, need a demo, or want to learn more about Pappa.ai? We&rsquo;re here to help.
            </p>
          </div>

          {/* Form card */}
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start">
            <div className="rounded-3xl border border-[#EDE9FE] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-[0_30px_70px_-30px_rgba(79,70,229,0.35)] dark:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
              {sent ? (
                <div className="py-10 text-center" role="status">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ECFDF5] dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-[#0F172A] dark:text-white">Thanks, {sent.name.trim().split(' ')[0]}!</h2>
                  <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                    We&rsquo;ve received your message about &ldquo;{sent.subject}&rdquo; and will reply to{' '}
                    <span className="font-semibold text-[#0F172A] dark:text-white">{sent.email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-7 inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#4F46E5] dark:text-indigo-300 hover:bg-[#F5F3FF] dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#0F172A] dark:text-white">Send Us a Message</h2>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#475569] dark:text-slate-400">
                    Fill in the details below and our team will get back to you soon.
                  </p>

                  <form onSubmit={onSubmit} className="mt-6 space-y-4">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="contact-name" className={LABEL}>
                          Name
                          <Required />
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your name"
                          required
                          value={form.name}
                          onChange={onChange}
                          className={`${FIELD} h-11`}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className={LABEL}>
                          Email
                          <Required />
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="Enter your email"
                          required
                          value={form.email}
                          onChange={onChange}
                          className={`${FIELD} h-11`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className={LABEL}>
                        Subject
                        <Required />
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder="Enter a subject"
                        required
                        value={form.subject}
                        onChange={onChange}
                        className={`${FIELD} h-11`}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={LABEL}>
                        Message
                        <Required />
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        placeholder="Type your message here"
                        required
                        value={form.message}
                        onChange={onChange}
                        className={`${FIELD} resize-none overflow-y-auto py-2.5 h-[96px]`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl pappa-cta text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(79,70,229,0.7)] hover:bg-[#4338CA] active:bg-[#3730A3] disabled:opacity-70 disabled:cursor-wait transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4F46E5]/30"
                    >
                      {submitting ? 'Sending…' : 'Send Message'}
                      {!submitting && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Contact details, stacked right under the intro. */}
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="space-y-4">
              {DETAILS.map(({ icon: Icon, label, value, href, color }) => (
                <li key={label} className="flex items-center gap-3.5">
                  <Icon className={`h-6 w-6 shrink-0 ${color}`} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm text-[#475569] dark:text-slate-400">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        className="block break-words text-base font-bold text-[#0F172A] dark:text-white hover:text-[#4F46E5] dark:hover:text-indigo-300 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="block text-base font-bold text-[#0F172A] dark:text-white">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
