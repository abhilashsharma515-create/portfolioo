import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FolderGit2,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {
  ACHIEVEMENTS_LIST,
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
  PROJECTS_LIST,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeContactSectionProps {
  onDownloadResume: () => void;
  onPrintResume: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ResumeContactSection({
  onDownloadResume,
  onPrintResume,
}: ResumeContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully in restricted clipboard contexts
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({name: '', email: '', subject: '', message: ''});
    setSubmitted(false);
    setErrorMsg(null);
  };

  return (
    <div className="py-16 sm:py-20">
      <section id="resume" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-400">Curriculum Vitae</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Resume Summary
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onPrintResume}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
            >
              <Printer className="h-4 w-4 text-indigo-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        <div
          id="resume-printable"
          className="mt-8 rounded-xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-700/80 pb-6 md:flex-row md:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-50">
                {PORTFOLIO_PROFILE.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-indigo-300">
                {PORTFOLIO_PROFILE.tagline}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
              <span>{PORTFOLIO_PROFILE.location}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="font-mono tabular-nums">{PORTFOLIO_PROFILE.phone}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{PORTFOLIO_PROFILE.emailPlaceholder}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{PORTFOLIO_PROFILE.githubHandle}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Education
                </h4>
                <div className="mt-3 space-y-3">
                  {EDUCATION_LIST.map((edu) => (
                    <div key={edu.id}>
                      <p className="text-sm font-semibold text-slate-100">{edu.institution}</p>
                      <p className="text-xs text-slate-300">{edu.degree}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Technical Stack
                </h4>
                <div className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-medium text-slate-100">{cat.title}:</span>{' '}
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Featured Projects
                </h4>
                <div className="mt-3 space-y-3">
                  {PROJECTS_LIST.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-100">{proj.title}</p>
                        <span className="font-mono text-xs text-slate-400">
                          {proj.techStack.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                        {proj.shortDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Certifications &amp; Achievements
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {CERTIFICATIONS_LIST.map((c) => c.title).join(' · ')} —{' '}
                  {ACHIEVEMENTS_LIST.map((a) => a.title).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="no-print mx-auto mt-16 max-w-6xl border-t border-slate-800/80 px-4 pt-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-400">Get in Touch</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Open to software engineering internships, full-stack web projects, AI/ML
              collaborations, and hackathon teams.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#1E293B] px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href="tel:+919001093009"
                      className="font-mono text-sm font-medium text-slate-100 hover:text-indigo-300 tabular-nums"
                    >
                      {PORTFOLIO_PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#1E293B] px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.emailPlaceholder}`}
                      className="block truncate text-sm font-medium text-slate-100 hover:text-indigo-300"
                    >
                      {PORTFOLIO_PROFILE.emailPlaceholder}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.emailPlaceholder, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#1E293B] px-4 py-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-100">
                    {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
              </div>

              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#1E293B] px-4 py-3.5 transition-colors hover:border-slate-700"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="truncate text-sm font-medium text-slate-100">
                      {PORTFOLIO_PROFILE.githubUrl}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-50">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Share a project inquiry, internship opportunity, or technical question.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-300">
                    <Check className="h-5 w-5" />
                    <h4 className="font-display text-base font-semibold">
                      Message Ready for {PORTFOLIO_PROFILE.name}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Thank you, <span className="font-medium">{form.name}</span>. Your message has
                    been recorded locally. You can also reach out directly at{' '}
                    <span className="font-mono text-indigo-300">{PORTFOLIO_PROFILE.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 bg-[#0F172A] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:text-white cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                        placeholder="Jane Doe"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                        placeholder="you@example.com"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({...prev, subject: e.target.value}))}
                      placeholder="Internship Opportunity / Project Collaboration"
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                      placeholder="Write your message here..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
