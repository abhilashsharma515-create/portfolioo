import {ArrowDownRight, Code2, Download} from 'lucide-react';
import {useState} from 'react';
import {HERO_HIGHLIGHTS, PORTFOLIO_PROFILE} from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({onDownloadResume}: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="no-print relative border-b border-slate-800/80 pt-12 pb-14 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-indigo-400">
              {PORTFOLIO_PROFILE.tagline}
            </p>

            <h1
              className="mt-3 font-display font-bold tracking-tight text-slate-50 text-balance"
              style={{fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)', lineHeight: 1.08}}
            >
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PORTFOLIO_PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-indigo-500 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] cursor-pointer"
              >
                <Download className="h-4 w-4 text-indigo-400" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-800 bg-[#1E293B]">
              {!imageError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt="Minimalist dark-slate software engineering workstation displaying abstract indigo geometric network topology"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-indigo-950/50 p-8 text-center">
                  <Code2 className="h-10 w-10 text-indigo-400" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-100">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Full-Stack &amp; AI Engineering
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 text-xs text-slate-300">
                <span>Full-Stack · Cybersecurity UI · AI &amp; ML</span>
                <span className="font-mono text-indigo-300">REVA University</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/90 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-800/90 bg-[#1E293B]/60 px-5 py-4"
            >
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-base font-semibold text-slate-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
