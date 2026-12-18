import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { OutlineFillTitle, SectionReveal } from './MotionPrimitives';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  company: string;
}

interface SubmissionResult {
  status: 'idle' | 'submitting' | 'success' | 'error';
  mode?: 'email' | 'webhook' | 'server_saved';
  feedback?: string;
  mailtoHref?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    company: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [result, setResult] = useState<SubmissionResult>({ status: 'idle' });

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    const name = form.fullName.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    } else if (name.length > 100) {
      errors.fullName = 'Full name must be 100 characters or fewer.';
    }

    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (subject.length < 3) {
      errors.subject = 'Please enter a brief subject (at least 3 characters).';
    } else if (subject.length > 140) {
      errors.subject = 'Subject must be 140 characters or fewer.';
    }

    if (message.length < 10) {
      errors.message = 'Please write a message of at least 10 characters.';
    } else if (message.length > 3000) {
      errors.message = 'Message must be 3000 characters or fewer.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const mailtoFallback = buildMailtoHref();
    setResult({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          company: form.company,
          formLoadedAt,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        mode?: 'email' | 'webhook' | 'server_saved';
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setResult({
          status: 'error',
          feedback:
            payload?.error ||
            'Unable to send your message right now. You can reach me directly via email or Telegram.',
          mailtoHref: mailtoFallback,
        });
        return;
      }

      setResult({
        status: 'success',
        mode: payload.mode,
        feedback: payload.message,
        mailtoHref: mailtoFallback,
      });

      setForm({ fullName: '', email: '', subject: '', message: '', company: '' });
      setFieldErrors({});
    } catch {
      setResult({
        status: 'error',
        feedback:
          'Network error while submitting the form. Please try again or reach out directly via email.',
        mailtoHref: mailtoFallback,
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-halftone-dots relative -mt-6 rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#0f572a]/16 dark:border-[#86efac]/18 pt-20 pb-28 sm:pt-28 sm:pb-36 shadow-[0_-18px_48px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Centered Giant Hollow-to-Solid Editorial Heading */}
        <SectionReveal className="mx-auto max-w-[820px] text-center mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6c7e73] dark:text-[#7e9987]">
            Get In Touch
          </p>
          <h2 className="mt-4">
            <OutlineFillTitle
              text="LET'S GET IN TOUCH"
              className="font-display text-[clamp(3.4rem,8.5vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[0.03em]"
            />
          </h2>
          <p className="mx-auto mt-6 max-w-[480px] text-sm sm:text-[0.95rem] leading-[1.65] text-[#485b4f] dark:text-[#c2d6c9]">
            {portfolioData.contact.description}
          </p>
        </SectionReveal>

        {/* Hairline Split Grid */}
        <div className="grid grid-cols-1 gap-12 border-t border-[#0f572a]/18 dark:border-[#86efac]/18 pt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Column: Details & Social Links */}
          <SectionReveal delay={0.08} className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0f572a]/18 dark:border-[#86efac]/18 text-[#0f572a] dark:text-[#86efac]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6c7e73] dark:text-[#7e9987]">
                    Email
                  </p>
                  <a
                    href={portfolioData.personal.socials.email}
                    className="mt-1 inline-block text-sm text-[#16301f] dark:text-[#f0fdf4] hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0f572a]/18 dark:border-[#86efac]/18 text-[#0f572a] dark:text-[#86efac]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6c7e73] dark:text-[#7e9987]">
                    Location & Study
                  </p>
                  <p className="mt-1 text-sm text-[#16301f] dark:text-[#f0fdf4]">
                    {portfolioData.personal.university} · {portfolioData.personal.location}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9] pt-2">
                {portfolioData.contact.availabilityNote}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6c7e73] dark:text-[#7e9987]">
                Connect
              </p>
              <div className="mt-4 flex flex-col gap-3 w-fit">
                <a
                  href={portfolioData.personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm text-[#485b4f] dark:text-[#c2d6c9] hover:text-[#16301f] dark:hover:text-[#00e755] transition-colors"
                >
                  <Github className="h-4 w-4 text-[#0f572a] dark:text-[#86efac]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href={portfolioData.personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm text-[#485b4f] dark:text-[#c2d6c9] hover:text-[#16301f] dark:hover:text-[#00e755] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#0f572a] dark:text-[#86efac]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href={portfolioData.personal.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm text-[#485b4f] dark:text-[#c2d6c9] hover:text-[#16301f] dark:hover:text-[#00e755] transition-colors"
                >
                  <Send className="h-4 w-4 text-[#0f572a] dark:text-[#86efac]" aria-hidden="true" />
                  <span>Telegram (@Mosisa777)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href={portfolioData.personal.cvUrl}
                  download={portfolioData.personal.cvDownloadName}
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-[#0f572a] dark:text-[#00e755] hover:underline transition-colors pt-1"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </SectionReveal>

          {/* Right Column: Validated Form */}
          <SectionReveal delay={0.12}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[6px] border border-[#0f572a]/16 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-6 sm:p-8 space-y-5"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#16301f] dark:text-[#f0fdf4]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (fieldErrors.fullName) {
                        setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? 'error-full-name' : undefined}
                    className="mt-2 w-full rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#e5f5eb]/60 dark:bg-[#1a221d]/70 px-3.5 py-2.5 text-sm text-[#16301f] dark:text-[#f0fdf4] placeholder:text-[#6c7e73] focus:border-[#00e755] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p id="error-full-name" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#16301f] dark:text-[#f0fdf4]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                    className="mt-2 w-full rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#e5f5eb]/60 dark:bg-[#1a221d]/70 px-3.5 py-2.5 text-sm text-[#16301f] dark:text-[#f0fdf4] placeholder:text-[#6c7e73] focus:border-[#00e755] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#16301f] dark:text-[#f0fdf4]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship, project collaboration, or inquiry"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (fieldErrors.subject) {
                      setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                  className="mt-2 w-full rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#e5f5eb]/60 dark:bg-[#1a221d]/70 px-3.5 py-2.5 text-sm text-[#16301f] dark:text-[#f0fdf4] placeholder:text-[#6c7e73] focus:border-[#00e755] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#16301f] dark:text-[#f0fdf4]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share details about your idea, timeline, or how we could collaborate..."
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                  className="mt-2 w-full rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#e5f5eb]/60 dark:bg-[#1a221d]/70 px-3.5 py-2.5 text-sm text-[#16301f] dark:text-[#f0fdf4] placeholder:text-[#6c7e73] focus:border-[#00e755] focus:outline-none resize-y"
                />
                {fieldErrors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {result.status === 'success' && (
                <div
                  role="status"
                  className="rounded-[4px] border border-[#00e755]/45 bg-[#00e755]/10 p-4 text-xs leading-relaxed text-[#16301f] dark:text-[#f0fdf4]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0f572a] dark:text-[#00e755]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        {result.mode === 'email'
                          ? 'Message delivered'
                          : 'Message recorded on server'}
                      </p>
                      <p className="mt-1">{result.feedback}</p>
                      {result.mode === 'server_saved' && result.mailtoHref && (
                        <a
                          href={result.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold underline hover:opacity-80"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Also send directly via your email client</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {result.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-[4px] border border-rose-500/40 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-800 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Could not complete submission</p>
                      <p className="mt-1">{result.feedback}</p>
                      {result.mailtoHref && (
                        <a
                          href={result.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold underline hover:opacity-80"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via your email client instead</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                  Validated & spam-protected submission.
                </p>
                <button
                  type="submit"
                  disabled={result.status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#00e755] px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-black hover:opacity-90 active:scale-95 disabled:opacity-60 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{result.status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
