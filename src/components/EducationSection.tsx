import {GraduationCap} from 'lucide-react';
import {EDUCATION_LIST} from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="no-print border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-400">Academic Background</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Education
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Foundations in Computer Science, Artificial Intelligence, and Machine Learning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu, index) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#1E293B] p-6 transition-colors duration-150 hover:border-slate-700 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-indigo-400 tabular-nums">
                    0{index + 1}.
                  </span>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <GraduationCap className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>{edu.status}</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-slate-50">
                  {edu.institution}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-indigo-300">{edu.degree}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{edu.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
