import {Award, Trophy} from 'lucide-react';
import {ACHIEVEMENTS_LIST, CERTIFICATIONS_LIST} from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section id="credentials" className="no-print border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-indigo-400">Recognition &amp; Continuous Learning</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Certifications &amp; Achievements
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-800 bg-[#1E293B] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {CERTIFICATIONS_LIST.length} earned
              </span>
            </div>

            <div className="mt-5 divide-y divide-slate-800/90">
              {CERTIFICATIONS_LIST.map((cert, idx) => (
                <div key={cert.id} className={idx === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-slate-100">
                      {cert.title}
                    </h4>
                    <span className="text-xs font-medium text-indigo-300">{cert.issuer}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#1E293B] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  Achievements
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {ACHIEVEMENTS_LIST.length} highlights
              </span>
            </div>

            <div className="mt-5 divide-y divide-slate-800/90">
              {ACHIEVEMENTS_LIST.map((item, idx) => (
                <div key={item.id} className={idx === 0 ? 'pb-5' : 'pt-5'}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-slate-100">
                      {item.title}
                    </h4>
                    <span className="text-xs font-medium text-indigo-300">{item.context}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
